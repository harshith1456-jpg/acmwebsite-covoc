/** [first, end) frame numbers. */
export type FrameRanges = ReadonlyArray<readonly [number, number]>;

/**
 * The hero film. It opens on the ACM mark and starts and ends on the same
 * ACM blue (#1066b0), so the loop is seamless. Same cut as hero-film-3, on
 * blue instead of navy and at a higher bitrate, so the timings below carry over
 * (re-measured from the top strip of every frame: identical).
 */
export const HERO_VIDEO = {
  src: "/home/hero-film-4.mp4",
  poster: "/home/hero-film-4-poster.jpg",
  fps: 30,
  /**
   * Frames where the strip behind the navbar is light (navy text). Measured
   * with `node scripts/measure-hero-tone.mjs public/home/hero-film-4.mp4`.
   * Re-run it whenever the video changes; set to null to fall back to
   * reading the video live (slightly later switches).
   */
  lightFrames: [
    [215, 258], // white "student-driven", 7.17–8.60s
    [300, 498], // lavender "we host…", 10.00–16.60s
  ] as FrameRanges | null,
  /**
   * Frames where event photos slide behind the navbar's text: part light,
   * part dark, so the text stays white with a stronger shadow.
   */
  busyFrames: [
    [992, 1072], // "More than events" photo montage, 33.07–35.73s
  ] as FrameRanges,
};
