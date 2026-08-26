export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  badge: string;
  alignment: "left" | "right";
}

export const TIMELINE_EVENTS: EventItem[] = [
  {
    id: "webathon-5",
    title: "Webathon 5.0",
    description:
      "Flagship 24–hour hackathon pushing the boundaries of modern web development and distributed systems.",
    date: "SEPTEMBER 2024",
    badge: "500+ Participants",
    alignment: "left",
  },
  {
    id: "query-quest",
    title: "Query Quest",
    description:
      "The event featured mystery-based SQL challenges, to test logical thinking and database problem-solving abilities",
    date: "SEPTEMBER 2024",
    badge: "150+ Participants",
    alignment: "right",
  },
  {
    id: "ai-continuum",
    title: "AI Continuum",
    description:
      "Expert-led session exploring LLMs, diffusion models, and the ethical landscape of AI development.",
    date: "OCTOBER 2024",
    badge: "300+ Participants",
    alignment: "left",
  },
  {
    id: "protocol-zero",
    title: "Protocol Zero",
    description:
      "High-stakes CTF tournament focused on penetration testing, cryptography, and forensics.",
    date: "AUGUST 2024",
    badge: "200+ Participants",
    alignment: "right",
  },
  {
    id: "tech-tournament",
    title: "Tech Tournament",
    description:
      "Sustainability-themed hackathon building solutions for climate change and urban efficiency.",
    date: "SEPTEMBER 2024",
    badge: "400+ Participants",
    alignment: "left",
  },
  {
    id: "winter-coding-contest-5",
    title: "Winter Coding Contest 5.0",
    description:
      "Winter of Code initiative mentored by industry veterans to foster open-source excellence.",
    date: "JUNE 2024",
    badge: "80+ Contributors",
    alignment: "right",
  },
  {
    id: "replcon",
    title: "Replcon",
    description:
      "Prestigious alumni networking dinner and awards ceremony celebrating technical achievements.",
    date: "MAY 2024",
    badge: "250+ Attendees",
    alignment: "left",
  },
];
