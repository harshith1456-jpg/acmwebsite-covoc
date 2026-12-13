/**
 * Frosted glass tinted ACM blue, for cards on the white page: a blue wash
 * fading to clear white across the card, blurred, with a bright edge, a lit
 * top and a soft shadow to lift it off the page. Shared by the event,
 * project, membership and contact cards.
 */
export const GLASS =
  "rounded-[24px] border border-white/80 bg-[linear-gradient(140deg,rgb(20_120_200/0.3)_0%,rgb(143_205_242/0.22)_50%,rgb(255_255_255/0.55)_100%)] shadow-[0_24px_60px_-28px_rgb(12_42_71/0.35),0_0_0_1px_rgb(20_120_200/0.12),inset_0_1px_0_rgb(255_255_255/0.95)] backdrop-blur-[26px] backdrop-saturate-[1.6]";

/** A section on ACM blue: deep at the top left, brighter towards the bottom right. */
export const BLUE_BAND = "bg-[linear-gradient(155deg,#0b4a85_0%,#1268b2_100%)] text-white";

/** Frosted glass tile for cards and logo boxes sitting on top of `BLUE_BAND`. */
export const BLUE_GLASS =
  "rounded-[20px] border border-white/22 bg-[linear-gradient(145deg,rgb(255_255_255/0.16)_0%,rgb(143_205_242/0.10)_55%,rgb(255_255_255/0.06)_100%)] shadow-[0_18px_36px_-22px_rgb(6_24_48/0.65),inset_0_1px_0_rgb(255_255_255/0.34)] backdrop-blur-md backdrop-saturate-[1.35]";
