/* ── Gallery (photos from vnrvjiet.acm.org/gallery) ────────────────────── */

export const GALLERY_KINDS = [
  { id: "contests", label: "Contests" },
  { id: "workshops", label: "Workshops" },
  { id: "talks", label: "Talks" },
  { id: "freshers", label: "Freshers" },
] as const;

export type GalleryKind = (typeof GALLERY_KINDS)[number]["id"];

export type GalleryPhoto = {
  slug: string;
  width: number;
  height: number;
  /** What's in the picture, for screen readers. */
  alt: string;
  /** The event, as the chapter captioned it. */
  caption: string;
  kind: GalleryKind;
};

/** Where a photo is served from (public/gallery). */
export const gallerySrc = (slug: string) => `/gallery/${slug}.jpg`;

export const GALLERY_COPY = {
  heading: "From our events",
  description: "Photos from ACM VNRVJIET's coding contests, hackathons, workshops, talks and freshers' events.",
} as const;

export const GALLERY_PHOTOS: readonly GalleryPhoto[] = [
  { slug: "wcc-4-ks-auditorium", width: 1253, height: 564, kind: "contests", caption: "Winter Coding Contest 4.0 at KS Auditorium", alt: "The KS Auditorium stage dressed with big blue ACM WCC letters" },
  { slug: "agentic-ai-students", width: 1164, height: 656, kind: "workshops", caption: "Students at the Agentic AI workshop", alt: "A full computer lab of students at laptops facing the speaker" },
  { slug: "come-become-a-coder", width: 1014, height: 761, kind: "talks", caption: "Speaker at Come Become a Coder", alt: "A speaker pointing to a slide on biological neural networks in a full lecture hall" },
  { slug: "webathon-3-round-1", width: 760, height: 1014, kind: "contests", caption: "Round 1 of Webathon 3.0", alt: "Volunteers gathered round a participant's laptop during the first round" },
  { slug: "freshers-stall", width: 1092, height: 716, kind: "freshers", caption: "Introducing ACM VNRVJIET to the freshers", alt: "Four volunteers at the ACM stall behind big blue ACM letters" },
  { slug: "ai-hack-day-inauguration", width: 1258, height: 951, kind: "contests", caption: "Inauguration ceremony at AI Hack Day", alt: "Faculty lighting the ceremonial lamp to open AI Hack Day" },
  { slug: "stack-track-session", width: 760, height: 829, kind: "workshops", caption: "Stack Track at APJ Abdul Kalam Auditorium", alt: "A volunteer walking through a search algorithm on the big screen" },
  { slug: "illuminare-guest-speaker", width: 1014, height: 761, kind: "talks", caption: "Guest speaker at Illuminare", alt: "A guest speaker being thanked with a plant on stage" },
  { slug: "wcc-4-winners", width: 1073, height: 716, kind: "contests", caption: "Winners at Winter Coding Contest 4.0", alt: "Winners holding certificates on stage with faculty, behind the ACM WCC letters" },
  { slug: "pyspace", width: 1082, height: 716, kind: "workshops", caption: "Students at PySpace", alt: "A packed classroom of students with laptops as PySpace begins" },
  { slug: "webathon-3-evaluation", width: 1016, height: 760, kind: "contests", caption: "Evaluation at round 2 of Webathon 3.0", alt: "A judge reviewing a team's project on their laptops" },
  { slug: "induction-2024-speakers", width: 1092, height: 716, kind: "freshers", caption: "Speakers at Induction Program 2024", alt: "Two speakers on stage in front of screens showing the chapter's recent events" },
  { slug: "talk-session", width: 760, height: 1014, kind: "talks", caption: "Talk session", alt: "Students gathered round a lectern with a laptop" },
  { slug: "replicon-round-2", width: 1011, height: 761, kind: "contests", caption: "Round 2 of Replicon", alt: "Participants working at rows of computers in a lab" },
  { slug: "deep-learning-inauguration", width: 1014, height: 761, kind: "workshops", caption: "Inauguration of the Deep Learning Workshop", alt: "Faculty lighting the lamp on stage as volunteers look on" },
  { slug: "coding-blitz", width: 1014, height: 761, kind: "contests", caption: "Participants at Coding Blitz", alt: "Contestants coding at desktop computers" },
  { slug: "tech-spectrum-speaker", width: 1073, height: 716, kind: "talks", caption: "Speaker at Tech Spectrum", alt: "A student with a mic standing among a packed audience" },
  { slug: "websculpt", width: 850, height: 914, kind: "workshops", caption: "Websculpt", alt: "Two volunteers checking something on a laptop in the lab" },
  { slug: "wcc-2-winners", width: 1073, height: 716, kind: "contests", caption: "Winners of Winter Coding Contest 2.0", alt: "Winners and faculty lined up on stage above the ACM letters" },
  { slug: "ml-workshop", width: 1014, height: 761, kind: "workshops", caption: "Machine learning workshop", alt: "Students talking round a laptop at a table" },
  { slug: "ai-hack-day-hosts", width: 760, height: 1014, kind: "contests", caption: "AI Hack Day", alt: "Two hosts at the lectern on the AI Hack Day stage" },
  { slug: "illuminare-speaker", width: 1073, height: 716, kind: "talks", caption: "Speaker at Illuminare", alt: "A student speaking into a mic on stage beside a web development slide" },
  { slug: "stack-track-speakers", width: 1014, height: 761, kind: "workshops", caption: "Speakers at Stack Track", alt: "Eight speakers posing in front of the Stack Track slides" },
  { slug: "wcc-4-round-2", width: 1014, height: 761, kind: "contests", caption: "Round 2 of Winter Coding Contest 4.0", alt: "Contestants seated in a blue auditorium" },
  { slug: "coding-101-ks-auditorium", width: 1105, height: 693, kind: "workshops", caption: "Coding 101 at KS Auditorium", alt: "A speaker on the steps of KS Auditorium with students filling the seats" },
  { slug: "tech-spectrum-participants", width: 1073, height: 716, kind: "talks", caption: "Participants at Tech Spectrum", alt: "Three students presenting with a mic in front of their slide" },
  { slug: "code-surge-round-2", width: 1014, height: 761, kind: "contests", caption: "Round 2 of Code Surge", alt: "Rows of contestants at desktop computers with Code Surge on the projector" },
  { slug: "agentic-ai-speaker", width: 1014, height: 761, kind: "workshops", caption: "Speaker at the Agentic AI workshop", alt: "The speaker being thanked with a plant beside the workshop poster" },
  { slug: "wcc-2-participants", width: 1073, height: 716, kind: "contests", caption: "Participants at Winter Coding Contest 2.0", alt: "A contestant in an ACM VNRVJIET contest shirt at a computer" },
  { slug: "python-workshop", width: 873, height: 431, kind: "workshops", caption: "Python workshop for first years", alt: "A speaker at the lectern addressing first-year students" },
  { slug: "webathon-2-round-2", width: 1014, height: 761, kind: "contests", caption: "Round 2 of Webathon 2.0", alt: "Teams at work in a large computer lab" },
  { slug: "coding-101-speaker", width: 1073, height: 716, kind: "workshops", caption: "Speaker at Coding 101", alt: "A speaker in a hoodie talking into a mic to students in the auditorium" },
  { slug: "webathon-3-winners", width: 1014, height: 761, kind: "contests", caption: "Winners of Webathon 3.0", alt: "Webathon 3.0 winners posing with faculty and volunteers" },
];
