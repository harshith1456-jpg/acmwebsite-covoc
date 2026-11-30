import type { DrawingName } from "@/components/events/event-drawing";

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  /** Academic / calendar year this event belongs to, e.g. "2024". */
  year: string;
  badge: string;
  alignment: "left" | "right";
  /** A photo from the event, cropped 4:5 (portrait). */
  photo: { src: string; alt: string };
  /** The line drawing beside its card on wide screens. */
  drawing: DrawingName;
}

/** Sentence case for dates stored in capitals ("SEPTEMBER 2024" → "September 2024"). */
export const formatDate = (date: string) => date.charAt(0) + date.slice(1).toLowerCase();

export const TIMELINE_EVENTS: EventItem[] = [
  {
    id: "webathon-5",
    title: "Webathon 5.0",
    description:
      "Flagship 24–hour hackathon pushing the boundaries of modern web development and distributed systems.",
    date: "SEPTEMBER 2024",
    year: "2024",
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
    date: "SEPTEMBER 2024",
    year: "2024",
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
    date: "OCTOBER 2024",
    year: "2024",
    badge: "300+ Participants",
    alignment: "left",
    photo: { src: "/events/ai-continuum.jpg", alt: "A speaker with a mic talking to the room at AI Continuum" },
    drawing: "ai",
  },
  {
    id: "protocol-zero",
    title: "Protocol Zero",
    description:
      "High-stakes CTF tournament focused on penetration testing, cryptography, and forensics.",
    date: "AUGUST 2024",
    year: "2024",
    badge: "200+ Participants",
    alignment: "right",
    photo: { src: "/events/protocol-zero-stage.jpg", alt: "The auditorium stage with Protocol Zero on the screens" },
    drawing: "ctf",
  },
  {
    id: "tech-tournament",
    title: "Tech Tournament",
    description:
      "Sustainability-themed hackathon building solutions for climate change and urban efficiency.",
    date: "SEPTEMBER 2024",
    year: "2024",
    badge: "400+ Participants",
    alignment: "left",
    photo: { src: "/events/tech-tournament.jpg", alt: "Organisers and faculty together in the lab at Tech Tournament" },
    drawing: "bracket",
  },
  {
    id: "winter-coding-contest-5",
    title: "Winter Coding Contest 5.0",
    description:
      "Winter of Code initiative mentored by industry veterans to foster open-source excellence.",
    date: "JUNE 2024",
    year: "2024",
    badge: "80+ Contributors",
    alignment: "right",
    photo: { src: "/events/winter-coding-contest-5.jpg", alt: "Winners holding certificates on stage at Winter Coding Contest 5.0" },
    drawing: "snowman",
  },
  {
    id: "replcon",
    title: "Replcon",
    description:
      "Prestigious alumni networking dinner and awards ceremony celebrating technical achievements.",
    date: "MAY 2024",
    year: "2024",
    badge: "250+ Attendees",
    alignment: "left",
    photo: { src: "/events/replcon.jpg", alt: "Two winners receiving their prizes at Replcon" },
    drawing: "trophy",
  },
];
