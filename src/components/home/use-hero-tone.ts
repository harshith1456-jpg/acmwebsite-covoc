"use client";

import { useEffect, useRef } from "react";

import { HERO_VIDEO, type FrameRanges } from "@/components/home/hero-video";

export const NAV_HEIGHT = 72;

// Live fallback only: hysteresis so mid-tone frames don't flicker.
const LIGHT_ABOVE = 140;
const DARK_BELOW = 115;

type Tone = "light" | "dark" | "busy" | "page";

/**
 * Sets data-hero-tone on <html> ("light", "dark" or "busy") to match the
 * frame behind the navbar, while the film is actually behind it
 * (`isBehindNav`). Before that, while the hero's dark stage is behind the
 * bar (`isStageBehindNav`), it's "dark". Otherwise the bar sits on the light
 * page: "page".
 *
 * With a measured timeline, it predicts which video frame will be on screen
 * at the next paint and sets the tone for that frame, so the navbar flips on
 * the same frame as the cut. Without one, it reads the video live.
 */
export function useHeroTone(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  isBehindNav: () => boolean,
  isStageBehindNav: () => boolean = () => false,
) {
  const behindRef = useRef(isBehindNav);
  const stageRef = useRef(isStageBehindNav);
  useEffect(() => {
    behindRef.current = isBehindNav;
    stageRef.current = isStageBehindNav;
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const root = document.documentElement;

    let tone: Tone | null = null;
    const setTone = (next: Tone) => {
      if (next === tone) return;
      tone = next;
      root.dataset.heroTone = next;
    };
    // What the bar sits on when the film isn't behind it.
    const offFilm = (): Tone => (stageRef.current() ? "dark" : "page");
    setTone(offFilm());

    const ranges = HERO_VIDEO.lightFrames;
    const cleanups: Array<() => void> = [];

    if (ranges) {
      let vsync = 1000 / 60; // refined from real frame timings below
      const toneAt = (seconds: number): Tone => {
        const duration = video.duration || 0;
        const t = duration ? ((seconds % duration) + duration) % duration : seconds;
        // Small tolerance so timing jitter right on a cut can't hold it back a frame.
        const frame = Math.floor((t + (vsync * 0.3) / 1000) * HERO_VIDEO.fps);
        const within = (list: FrameRanges) => list.some(([a, b]) => frame >= a && frame < b);
        if (within(ranges)) return "light";
        return within(HERO_VIDEO.busyFrames) ? "busy" : "dark";
      };

      // Clock: the latest presented frame (from requestVideoFrameCallback),
      // advanced to the moment this paint reaches the screen.
      let clock: { mediaTime: number; displayAt: number } | null = null;
      let lastNow = 0;
      let frameHandle = 0;
      const supportsVFC = "requestVideoFrameCallback" in video;
      const onVideoFrame: VideoFrameRequestCallback = (_now, meta) => {
        clock = { mediaTime: meta.mediaTime, displayAt: meta.expectedDisplayTime };
        frameHandle = video.requestVideoFrameCallback(onVideoFrame);
      };
      if (supportsVFC) frameHandle = video.requestVideoFrameCallback(onVideoFrame);

      const resetClock = () => {
        clock = null;
      };
      video.addEventListener("seeking", resetClock);
      video.addEventListener("pause", resetClock);

      let raf = 0;
      const tick = (now: number) => {
        if (lastNow) {
          const d = now - lastNow;
          if (d > 4 && d < 50) vsync = vsync * 0.9 + d * 0.1;
        }
        lastNow = now;
        if (!behindRef.current()) {
          setTone(offFilm());
        } else {
          // The browser composites this paint's DOM with the video frame it picks
          // for the same vsync, which goes on screen two vsyncs from now
          // (requestVideoFrameCallback's expectedDisplayTime uses the same scale).
          const paintAt = now + 2 * vsync;
          let mediaTime: number;
          if (video.paused || video.seeking) {
            mediaTime = video.currentTime;
          } else if (clock) {
            mediaTime = clock.mediaTime + ((paintAt - clock.displayAt) / 1000) * video.playbackRate;
          } else {
            mediaTime = video.currentTime + ((2 * vsync) / 1000) * video.playbackRate;
          }
          setTone(toneAt(mediaTime));
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);

      cleanups.push(() => {
        cancelAnimationFrame(raf);
        if (supportsVFC && frameHandle) video.cancelVideoFrameCallback(frameHandle);
        video.removeEventListener("seeking", resetClock);
        video.removeEventListener("pause", resetClock);
      });
    } else {
      cleanups.push(sampleLive(video, setTone, () => behindRef.current(), offFilm));
    }

    return () => {
      cleanups.forEach((fn) => fn());
      delete root.dataset.heroTone;
    };
  }, [videoRef]);
}

/** Fallback: read the strip behind the bar on every decoded frame. */
function sampleLive(
  video: HTMLVideoElement,
  setTone: (t: Tone) => void,
  isBehind: () => boolean,
  offFilm: () => Tone,
) {
  const canvas = document.createElement("canvas");
  canvas.width = 48;
  canvas.height = 4;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return () => {};

  const sample = () => {
    if (!isBehind()) {
      setTone(offFilm());
      return;
    }
    if (document.hidden) return;
    const { videoWidth: vw, videoHeight: vh, clientWidth: cw, clientHeight: ch } = video;
    if (!vw || !vh || !cw || !ch || video.readyState < 2) return;
    // Map the bar's on-screen strip back into video pixels (object-cover, centred).
    const scale = Math.max(cw / vw, ch / vh);
    const sw = cw / scale;
    try {
      ctx.drawImage(video, (vw - sw) / 2, (vh - ch / scale) / 2, sw, NAV_HEIGHT / scale, 0, 0, 48, 4);
      const data = ctx.getImageData(0, 0, 48, 4).data;
      let sum = 0;
      for (let i = 0; i < data.length; i += 4) {
        sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      }
      const luma = sum / (data.length / 4);
      if (luma > LIGHT_ABOVE) setTone("light");
      else if (luma < DARK_BELOW) setTone("dark");
    } catch {
      /* Frame not readable yet; try again next frame. */
    }
  };

  let stopped = false;
  let handle = 0;
  const loop = () => {
    if (stopped) return;
    sample();
    handle = requestAnimationFrame(loop);
  };
  loop();

  return () => {
    stopped = true;
    cancelAnimationFrame(handle);
  };
}
