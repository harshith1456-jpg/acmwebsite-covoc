import type { DrawingName } from "@/components/events/event-drawing";
import { ARCHIVE_EVENTS } from "@/components/events/events-archive";

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  /** Academic year this event belongs to, e.g. "2025–26". */
  year: string;
  badge: string;
  alignment: "left" | "right";
  /** A photo from the event, cropped 4:5 (portrait). */
  photo: { src: string; alt: string };
  /** The line drawing beside its card on wide screens. */
  drawing: DrawingName;
}

export const EVENT_YEARS = [
  "2025–26",
  "2024–25",
  "2023–24",
  "2022–23",
  "2021–22",
  "2020–21",
  "2019–20",
  "2018–19",
] as const;

/** Sentence case for all-caps dates ("FEBRUARY 2026" → "February 2026"), preserving mixed-case dates. */
export const formatDate = (date: string) =>
  date === date.toUpperCase() ? date.charAt(0) + date.slice(1).toLowerCase() : date;

const CURRENT_YEAR_EVENTS: EventItem[] = [
  {
    id: "tesseract",
    title: "Tesseract",
    description:
      "A 1 v 1 technical knockout tournament covering programming, data structures, databases, and web technologies, complete with live bracket tracking and rapid-fire finalist rounds.",
    date: "AUGUST 2026",
    year: "2025–26",
    badge: "87 Participants",
    alignment: "left",
    photo: { src: "/events/tesseract.jpg", alt: "Students competing in the lab with the Tesseract banner projected on screen" },
    drawing: "bracket",
  },
  {
    id: "webathon-4",
    title: "Webathon 4.0",
    description:
      "Flagship 24–hour hackathon pushing the boundaries of modern web development and distributed systems.",
    date: "FEBRUARY 2026",
    year: "2025–26",
    badge: "500+ Participants",
    alignment: "left",
    photo: { src: "/events/webathon-5.jpg", alt: "Students gathered around a phone at Webathon 4.0" },
    drawing: "webathon",
  },
  {
    id: "query-quest",
    title: "Query Quest",
    description:
      "The event featured mystery-based SQL challenges, to test logical thinking and database problem-solving abilities",
    date: "MARCH 2026",
    year: "2025–26",
    badge: "150+ Participants",
    alignment: "right",
    photo: { src: "/events/query-quest.jpg", alt: "Students at lab computers during Query Quest" },
    drawing: "query",
  },
  {
    id: "ai-continuum",
    title: "AI Continuum",
    description:
      "Expert-led session exploring LLMs, diffusion models, and the ethical landscape of AI development.",
    date: "JANUARY 2026",
    year: "2025–26",
    badge: "300+ Participants",
    alignment: "left",
    photo: { src: "/events/ai-continuum.jpg", alt: "A speaker with a mic talking to the room at AI Continuum" },
    drawing: "ai",
  },
  {
    id: "protocol-zero",
    title: "Protocol Zero",
    description:
      "Interactive introductory technology session exploring web development, cybersecurity, and Data Science through live demonstrations and engaging quizzes.",
    date: "DECEMBER 2025",
    year: "2025–26",
    badge: "200+ Participants",
    alignment: "right",
    photo: { src: "/events/protocol-zero-stage.jpg", alt: "The auditorium stage with Protocol Zero on the screens" },
    drawing: "ctf",
  },
  {
    id: "tech-tournament",
    title: "Tech Tournament",
    description:
      "A 1 v 1 intensive coding competition that tests logical thinking, problem-solving, and algorithmic skills in a time-bound environment.",
    date: "NOVEMBER 2025",
    year: "2025–26",
    badge: "400+ Participants",
    alignment: "left",
    photo: { src: "/events/tech-tournament.jpg", alt: "Organisers and faculty together in the lab at Tech Tournament" },
    drawing: "bracket",
  },
  {
    id: "winter-coding-contest-5",
    title: "Winter Coding Contest 5.0",
    description:
      "A national competitive programming showdown , challenging student teams across india in dsa and algorithmic problem-solving.",
    date: "24th October, 2025 & 1st November, 2025",
    year: "2025–26",
    badge: "80+ Contributors",
    alignment: "right",
    photo: { src: "/events/winter-coding-contest-5.jpg", alt: "Winners holding certificates on stage at Winter Coding Contest 5.0" },
    drawing: "snowman",
  },
  {
    id: "replicon",
    title: "Replicon",
    description:
      "A two-round web development challenge that tests students on core HTML & CSS styling and pixel-accurate UI replication.",
    date: "AUG 2025",
    year: "2025–26",
    badge: "250+ Attendees",
    alignment: "left",
    photo: { src: "/events/replcon.jpg", alt: "Two winners receiving their prizes at Replicon" },
    drawing: "trophy",
  },
];

export const TIMELINE_EVENTS: EventItem[] = [...CURRENT_YEAR_EVENTS, ...ARCHIVE_EVENTS];
