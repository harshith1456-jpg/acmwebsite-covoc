import { MEMBER_COUNT } from "@/constants";

/**
 * Copy for the home page sections below the hero. Edit words here; the
 * components only lay them out.
 */

export const CHAPTER = {
  name: "ACM VNRVJIET",
  founded: "24 October 2018",
  email: "acm@vnrvjiet.in",
  location: "VNRVJIET, Bachupally, Hyderabad, Telangana",
} as const;

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/acm_vnrvjiet/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/acm-vnrvjiet/" },
  { label: "GitHub", href: "https://github.com/acmvnrvjiet" },
] as const;

/** The campus on Google Maps. */
export const CAMPUS_MAP_URL = "https://www.google.com/maps/search/?api=1&query=VNRVJIET%2C+Bachupally%2C+Hyderabad";

/* ── About ─────────────────────────────────────────────────────────────── */

/** One piece of chapter news for the first screen's notification stack. */
export type HeroUpdate = {
  id: string;
  /** Short status, e.g. "Coming soon", "Registrations open". */
  tag: string;
  title: string;
  /** One line; keep it under about 60 characters. */
  detail: string;
  when?: { day: string; month: string };
  icon: "code" | "users" | "trophy" | "megaphone" | "calendar";
  cta: { label: string; href: string };
};

export const HERO_UPDATES: readonly HeroUpdate[] = [
  {
    id: "darc-seminar",
    tag: "This December",
    title: "DARC seminar",
    detail: "A seminar in December, ahead of the Winter Coding Contest.",
    icon: "megaphone",
    cta: { label: "See events", href: "/events" },
  },
  {
    id: "webathon-5",
    tag: "Coming soon",
    title: "Webathon 5.0",
    detail: "Our 24-hour hackathon is back. Dates out soon.",
    icon: "code",
    cta: { label: "See events", href: "/events" },
  },
  {
    id: "membership",
    tag: "Open now",
    title: "Chapter membership",
    detail: `Join ${new Intl.NumberFormat("en-IN").format(MEMBER_COUNT)}+ students building things on campus.`,
    icon: "users",
    cta: { label: "Join ACM", href: "/home#membership" },
  },
];

export const ABOUT = {
  title: "Meet the chapter.",
  heading: "It started on 24 October 2018, as the sixth ACM student chapter in Telangana.",
  body: "We're a community of students who like building things and helping each other get better at it. Workshops, hackathons, seminars and coding contests, most of them planned, built and run by students, connecting what you learn in class with how technology works out in the world.",
  photo: { src: "/home/hero.jpg", alt: "ACM VNRVJIET members together on campus", caption: "The chapter, all together" },
} as const;

export type Stat = { value: number; suffix: string; label: string };

export const STATS: readonly Stat[] = [
  { value: MEMBER_COUNT, suffix: "+", label: "Active members" },
  { value: 65, suffix: "+", label: "Events so far" },
  { value: 10, suffix: "+", label: "Tech projects" },
  { value: 11830, suffix: "+", label: "Participants so far" },
];

/* ── Flagship events ───────────────────────────────────────────────────── */

export type FlagshipEvent = {
  id: string;
  name: string;
  kind: string;
  /** Which edition the figures below are from. */
  latest: string;
  /** What the latest edition achieved, three figures from the chapter's own report of it. */
  results: readonly { value: string; label: string }[];
  /** The event's own site, linked under the list. */
  url: string | null;
  /**
   * The top of the event's site, captured at 1440px wide. A picture rather
   * than the live site, so another site's scripts never run on this page.
   */
  screenshot?: { src: string; width: number; height: number };
};

export const FLAGSHIP_EVENTS: readonly FlagshipEvent[] = [
  {
    id: "wcc",
    name: "Winter Coding Contest",
    kind: "National-level coding contest",
    latest: "WCC 5.0, October–November 2025",
    results: [
      { value: "2400+", label: "registrations" },
      { value: "70", label: "finalists" },
      { value: "₹55,000", label: "prize pool" },
    ],
    url: "https://wcc6.pages.dev",
    screenshot: { src: "/home/sites/wcc-13in.jpg", width: 2016, height: 1265 },
  },
  {
    id: "tesseract",
    name: "Tesseract",
    kind: "1 vs 1 knockout tournament",
    latest: "Tesseract, August 2026",
    results: [
      { value: "87", label: "players" },
      { value: "4–5", label: "rounds" },
      { value: "₹7,000", label: "prize pool" },
    ],
    url: "https://tournament-event-backup-rose.vercel.app",
    screenshot: { src: "/home/sites/tesseract.jpg", width: 2016, height: 1538 },
  },
  {
    id: "webathon",
    name: "Webathon",
    kind: "24-hour hackathon",
    latest: "Webathon 4.0, February 2026",
    results: [
      { value: "1,274", label: "participants" },
      { value: "371", label: "finalists" },
      { value: "₹30,000", label: "prize pool" },
    ],
    url: "https://vnrvjiet.acm.org/webathon",
    screenshot: { src: "/home/sites/webathon.jpg", width: 2016, height: 1538 },
  },
];

/* ── Voices of the community (home) ────────────────────────────────────── */

export type Voice = {
  id: string;
  name: string;
  role: string;
  /** A round photo from public/; without one, their initials show instead */
  photo?: string;
  quote: string;
};

/**
 * Members and alumni on the chapter. Toned down from the chapter's earlier
 * site, same meaning in plainer words: check each one with the person before
 * it goes live.
 */
export const VOICES: readonly Voice[] = [
  {
    id: "siddhartha",
    name: "Siddhartha Samisetty",
    role: "Final year student",
    photo: "/home/avatar-siddhartha.jpg",
    quote:
      "I came in knowing only basic syntax. The seniors were always around to help, and that's honestly what got me to my first hackathon wins.",
  },
  {
    id: "rahul",
    name: "Rahul Varma",
    role: "Alumnus, VNR VJIET",
    photo: "/home/avatar-rahul.jpg",
    quote:
      "The ACM membership gave me access to the research papers I needed for my final year project. That alone made it worth it.",
  },
  {
    id: "ananya",
    name: "Ananya K.",
    role: "2nd year student",
    quote:
      "Webathon was 24 hours of very little sleep. I learnt more about deploying an app that night than in weeks of class.",
  },
];

/* ── Member stories ────────────────────────────────────────────────────── */

export type MemberStory = {
  id: string;
  name: string;
  role: string;
  /** A cut-out portrait from public/team/ (see constants/team.ts) */
  photo: string;
  /** In their own words, from the chapter's site (the opening sentences of each) */
  quote: string;
};

export const MEMBER_STORIES: readonly MemberStory[] = [
  {
    id: "vedasi",
    name: "B. Vedasi Chowdary",
    role: "Chairperson, 2025–26",
    photo: "/team/vedasi.png",
    quote:
      "ACM VNRVJIET has played a pivotal role in helping me discover my strengths and capabilities. The chapter provided me with the right environment to learn, explore, and grow through my experiences. As a volunteer in the technical team, contributing to website development and event design not only enhanced my technical skills but also helped me evolve personally and professionally.",
  },
  {
    id: "vedvardhan",
    name: "G. Vedvardhan",
    role: "Vice Chairperson, 2025–26",
    photo: "/team/vedvardhan.png",
    quote:
      "Being a part of the Technical Team at ACM VNRVJIET has been a transformative experience that went beyond technical learning. Working on website development and projects strengthened my coding, problem-solving, and innovation skills, while collaboration with peers improved my communication and teamwork.",
  },
  {
    id: "murali",
    name: "T. Murali Samant",
    role: "Secretary, 2025–26",
    photo: "/team/murali.png",
    quote:
      "My journey with ACM VNRVJIET has been full of learning, collaboration, and growth. Working with such a motivated team helped me strengthen my communication, teamwork, and problem-solving skills while creating memories I'll always value.",
  },
  {
    id: "shreshtha",
    name: "G. Shreshtha",
    role: "Membership Chair, 2025–26",
    photo: "/team/shreshtha.png",
    quote:
      "Joining ACM VNRVJIET opened doors to learning, growth, and self-discovery. Being part of the Events and PR team strengthened my teamwork, communication, and decision-making skills while helping me grow both personally and professionally.",
  },
  {
    id: "shradha",
    name: "J. Shradha",
    role: "Activities Coordinator, 2025–26",
    photo: "/team/shradha.png",
    quote:
      "Engaging with ACM has been an enriching experience that enabled me to grow beyond academics. Collaborating with my team to organize events and interact with diverse participants offered valuable lessons in teamwork, organization, and communication.",
  },
  {
    id: "siri-chandana",
    name: "N. Siri Chandana",
    role: "Events & PR Head, 2025–26",
    photo: "/team/siri-chandana.png",
    quote:
      "My journey as a volunteer at ACM VNRVJIET has been one of the most enriching and exciting parts of my college life. It allowed me to interact with amazing people, take part in event planning, and learn how to manage responsibilities efficiently.",
  },
  {
    id: "nikitha",
    name: "D. Nikitha Reddy",
    role: "Social Media Head, 2025–26",
    photo: "/team/nikitha.png",
    quote:
      "Volunteering with ACM VNRVJIET has been a great learning experience. It gave me the opportunity to collaborate with talented peers and contribute to technical events. Each event brought new challenges that pushed me to grow both personally and professionally.",
  },
  {
    id: "bavitha",
    name: "K. Bavitha",
    role: "Design Team Head, 2025–26",
    photo: "/team/bavitha.png",
    quote:
      "Volunteering at ACM VNRVJIET has been a truly enriching experience. It helped me step out of my comfort zone, explore new perspectives, and develop both my skills and mindset. These experiences have made me more confident and open to new challenges.",
  },
];

/* ── Membership ────────────────────────────────────────────────────────── */

export type MembershipTier = {
  id: string;
  name: string;
  scope: string;
  perks: readonly string[];
  cta: { label: string; href: string; external?: boolean };
  /** The one figure the card leads with. */
  highlight: { value: string; label: string };
};

export const MEMBERSHIP: readonly MembershipTier[] = [
  {
    id: "chapter",
    name: "Chapter member",
    scope: "ACM VNRVJIET",
    perks: [
      "First access to our hackathons, contests and workshops",
      "Mentoring from seniors who've been there",
      "Certificates for the events you take part in",
      "An acm.org email forwarding address and XRDS, ACM's student magazine",
    ],
    cta: { label: "Join ACM", href: "https://aspireup.ai/organization/acm-vnrvjiet/event/100199" },
    highlight: { value: `${new Intl.NumberFormat("en-IN").format(MEMBER_COUNT)}+`, label: "members on campus" },
  },
  {
    id: "global",
    name: "ACM member",
    scope: "Association for Computing Machinery",
    perks: [
      "Student membership, with the option to add the ACM Digital Library",
      "With the Digital Library: full-text papers, journals and proceedings",
      "Eligibility for ACM's global student research competitions",
      "Communications of the ACM, online",
    ],
    cta: { label: "Visit acm.org", href: "https://www.acm.org/membership/membership-options", external: true },
    highlight: { value: "Global", label: "the world's largest computing society" },
  },
];

/* ── Partners and sponsors ─────────────────────────────────────────────── */

export type Partner = {
  name: string;
  /**
   * In /public/home/partners/, cropped tight with a transparent background.
   * The strip shows every logo in white, so a colour logo works too, as long
   * as its background has been removed.
   */
  logo: string;
  /** The file's pixel size; the strip sizes logos by area from this. */
  width: number;
  height: number;
  href?: string;
};

/** Current and past sponsors of the Winter Coding Contest (wcc6.pages.dev). */
export const PARTNERS: readonly Partner[] = [
  { name: "HackerEarth", logo: "/home/partners/hackerearth.png", width: 312, height: 60 },
  { name: "ERP Tech Solutions", logo: "/home/partners/erp-tech.png", width: 188, height: 84 },
  { name: "Smart Interviews", logo: "/home/partners/smart-interviews.png", width: 95, height: 145 },
  { name: "Careerx.club", logo: "/home/partners/careerx.png", width: 424, height: 60 },
  { name: "Skyway Overseas Educational Services", logo: "/home/partners/skyway.png", width: 107, height: 132 },
  { name: "Global Vision Consultancy", logo: "/home/partners/global-vision.png", width: 206, height: 77 },
  { name: "stumagz", logo: "/home/partners/stumagz.png", width: 236, height: 69 },
  { name: "Blue Cloud Softech Solutions", logo: "/home/partners/bluecloud.png", width: 360, height: 60 },
];

export const PARTNERS_COPY = {
  heading: "Partners and sponsors",
  body: "The companies that back our coding contests, hackathons and workshops.",
  pitch: "Meet our students where they learn, build and compete.",
} as const;

/* ── Moments (real photos from our events) ─────────────────────────────── */

export const MOMENTS = {
  heading: ["Never a", "quiet week"],
  // body: "on ageWorkshops ntic AI and machine learning, speaker sessions, Tech Spectrum talks and a proper welcome for every new batch.",
  // body: "on ageWorkshops ntic AI and machine learning, speaker sessions, Tech Spectrum talks and a proper welcome for every new batch.",
  photos: [
    { src: "/home/moments/freshers.jpg", width: 446, height: 295, alt: "Four volunteers at the ACM stall behind big blue ACM letters", caption: "Introducing ACM to freshers" },
    { src: "/home/moments/agentic-ai-workshop.jpg", width: 356, height: 327, alt: "A full lab of students at laptops during a workshop", caption: "Agentic AI workshop" },
    { src: "/home/avatar-rahul.jpg", width: 512, height: 244, alt: "Volunteers and faculty on stage behind the ACM WCC letters", caption: "Winter Coding Contest Round-2" },
    { src: "/home/moments/tech-spectrum.jpg", width: 415, height: 277, alt: "A student speaking into a mic to a packed hall", caption: "Tech Spectrum" },
  ],
} as const;
