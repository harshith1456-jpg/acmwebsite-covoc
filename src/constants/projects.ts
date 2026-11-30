import type { ProjectArtName } from "@/components/projects/project-art";

/* ── Projects (from vnrvjiet.acm.org) ───────────────────────────────────── */

export type Project = {
  slug: string;
  title: string;
  body: string;
  /** What it's built with, as a short tag. */
  stack: string;
  source: string;
  /** Its thumbnail: a flat illustration of the idea. */
  art: ProjectArtName;
};

export const PROJECTS_COPY = {
  heading: "What we build",
  body: "Open-source tools our volunteers built to run the chapter's own events, from the first email to the last certificate.",
  github: "https://github.com/acmvnrvjiet",
} as const;

export const PROJECTS: readonly Project[] = [
  {
    slug: "event-attendance-app",
    title: "Event attendance app",
    body: "A web app that takes attendance by scanning the QR code on each student's ID card. Entries go straight into a spreadsheet, so the team can share the list with faculty at the event and keep statistics.",
    stack: "Web app",
    source: "https://github.com/acmvnrvjiet/digital-attendance",
    art: "attendance",
  },
  {
    slug: "automated-mailing-script",
    title: "Automated mailing script",
    body: "A Python script that writes and sends personalised, formatted emails in bulk, so every participant gets a message addressed to them.",
    stack: "Python",
    source: "https://github.com/acmvnrvjiet/Automated-Mailing-Script",
    art: "mail",
  },
  {
    slug: "id-card-generator",
    title: "ID card generator",
    body: "A React app that fills each member's details into an ID card template, ready to print.",
    stack: "React",
    source: "https://github.com/acmvnrvjiet/certificate_and_id_generator",
    art: "idcard",
  },
  {
    slug: "bill-generator",
    title: "Bill generator",
    body: "A Python script that reads payers from a spreadsheet and fills a bill template for each, producing membership receipts in one go.",
    stack: "Python",
    source: "https://github.com/acmvnrvjiet/Bill-Receipts-Generator",
    art: "bill",
  },
  {
    slug: "certificate-generator",
    title: "Certificate generator",
    body: "A React app that puts winners' and participants' names onto certificate templates for every event and contest.",
    stack: "React",
    source: "https://github.com/acmvnrvjiet/certificate_and_id_generator",
    art: "certificate",
  },
];
