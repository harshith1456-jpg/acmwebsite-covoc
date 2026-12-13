/**
 * The chapter team, shown on /team in two groups, like the leadership pages
 * on acm.org. Add each person in the order they should appear.
 *
 * Photos go in public/team/ as cut-outs: a 480 × 600 PNG with the background
 * removed and the top of the head about 20px from the top edge, so it rises
 * above the arch behind it. Without a photo a card shows the person's
 * initials instead.
 *
 * The faculty coordinator stays the same from year to year (FACULTY). The
 * core team, team heads and volunteers change every year: each year is one
 * TeamData, and the page's year dropdown lists every entry in TEAMS.
 * To add a new year, copy the newest one, change "year" and the people, and
 * put it first in TEAMS.
 */
import { ARCHIVE_TEAMS } from "@/constants/team-archive";

export type TeamMember = {
  name: string;
  /** e.g. "Chairperson", "Technical Head" */
  role: string;
  /** e.g. "/team/vedasi.png" */
  photo?: string;
  /**
   * "cutout" (default): transparent-background PNG standing in front of the arch.
   * "framed": regular portrait photo clipped inside the arch silhouette.
   */
  photoMode?: "cutout" | "framed";
  linkedin?: string;
};

export type Volunteer = { name: string; email?: string; linkedin?: string };

export type TeamData = {
  /** e.g. "2026–27"; shown in the dropdown and the page's intro */
  year: string;
  core: { title: string; size: number; members: readonly TeamMember[] };
  heads: { title: string; size: number; members: readonly TeamMember[] };
  volunteers: { title: string; groups: readonly { team: string; people: readonly Volunteer[] }[] };
};

/** The faculty coordinator: the same every year, so not in the year dropdown. */
export const FACULTY = {
  title: "Faculty coordinator",
  member: { name: "Mr. S. Murali Mohan", role: "Faculty Coordinator", photo: "/team/murali-mohan.png" } as TeamMember,
  /** His words, as on the chapter's site */
  message:
    "ACM, the student chapter of VNR VJIET, it was created to help and encourage the students to learn something new. To let the students know how the actual corporate world works outside. The Volunteers of ACM always strived to keep this student chapter in the first row having the only motto of providing a platform to know about the technical knowledge and support each other.",
};

const TEAM_2025_26: TeamData = {
  year: "2025–26",
  core: {
    title: "Core team",
    /** How many there are. If the list is ever empty, development shows this many placeholders. */
    size: 6,
    members: [
      { name: "B. Vedasi Chowdary", role: "Chairperson", photo: "/team/vedasi.png", linkedin: "https://www.linkedin.com/in/vedasi-balla-454337283/" },
      { name: "G. Vedvardhan", role: "Vice Chairperson", photo: "/team/vedvardhan.png", linkedin: "https://www.linkedin.com/in/vedvardhan-gyanmote-566995201/" },
      { name: "T. Murali Samant", role: "Secretary", photo: "/team/murali.png", linkedin: "https://www.linkedin.com/in/murali-samant-tejomurtula-51588231a/" },
      { name: "B. V. Swapanthi", role: "Treasurer", photo: "/team/swapanthi.png", linkedin: "https://www.linkedin.com/in/venkata-swapanthi-bommidi/" },
      { name: "G. Shreshtha", role: "Membership Chair", photo: "/team/shreshtha.png", linkedin: "https://www.linkedin.com/in/saishreshta-gudipati/" },
      { name: "J. Shradha", role: "Activities Coordinator", photo: "/team/shradha.png", linkedin: "https://www.linkedin.com/in/juluri-shradha-3103a131a/" },
    ] as TeamMember[],
  },
  heads: {
    title: "Team heads",
    size: 6,
    members: [
      { name: "D. Nikitha Reddy", role: "Social Media Head", photo: "/team/nikitha.png", linkedin: "https://www.linkedin.com/in/nikitha-reddy-danda/" },
      { name: "N. Siri Chandana", role: "Events & PR Head", photo: "/team/siri-chandana.png", linkedin: "https://www.linkedin.com/in/siri-chandana-nallamothu/" },
      { name: "A. Mani Shankar", role: "Technical Head", photo: "/team/mani-shankar.png", linkedin: "https://www.linkedin.com/in/a-manishankar/" },
      { name: "K. Bavitha", role: "Design Team Head", photo: "/team/bavitha.png", linkedin: "https://www.linkedin.com/in/bavitha-kolli-9544b4226/" },
      { name: "M. Shashi Preetham", role: "Coding Team Head", photo: "/team/shashi-preetham.png", linkedin: "https://www.linkedin.com/in/shashipreethammiryala/" },
      { name: "M. Sreeamritha", role: "Creative Team Head", photo: "/team/sreeamritha.png", linkedin: "https://www.linkedin.com/in/amritha-reddy-78a001306/" },
    ] as TeamMember[],
  },
  volunteers: {
    title: "Volunteers",
    /** By team, in the order the teams are shown */
    groups: [
    {
      team: "Technical",
      people: [
        { name: "Rohan Ginjupalli", email: "rohanchowdary00@gmail.com", linkedin: "https://www.linkedin.com/in/rohanginjupalli" },
        { name: "K. Sathvik", email: "kansathv@gmail.com", linkedin: "https://www.linkedin.com/in/sathvik-kandukuri-6b94402a3/" },
        { name: "G. Vennela", email: "gurrapuvennela5@gmail.com", linkedin: "https://www.linkedin.com/in/vennela-gurrapu-520302326" },
        { name: "Nandini Sunkara", email: "nandinisunkara7.7@gmail.com", linkedin: "https://www.linkedin.com/in/nandini-sunkara-644990311/" },
      ],
    },
    {
      team: "Events and PR",
      people: [
        { name: "M. S. Shritan", email: "shritan.medisetti.2507@gmail.com", linkedin: "https://www.linkedin.com/in/shritan-medisetti-3a7b84325" },
        { name: "Sri Varsha Mekala", email: "varshamekala57@gmail.com", linkedin: "https://www.linkedin.com/in/sri-varsha-mekala-004755352/" },
        { name: "Katakam Yashi Rukmini Dhanalakshmi", email: "katakamyashi11@gmail.com", linkedin: "https://www.linkedin.com/in/yashi-rukmini-dhanalakshmi-katakam-16bb971b5/" },
        { name: "B. Vidhatri", email: "vidhatrib127@gmail.com", linkedin: "https://www.linkedin.com/in/vidhatri-sreenivas-bb7b74395" },
        { name: "Srinivasa Prasad Gade", email: "srinivasaprasad.gade@gmail.com", linkedin: "https://www.linkedin.com/in/srinivasaprasad-gade-5841a9326" },
      ],
    },
    {
      team: "Social Media",
      people: [
        { name: "Akhila T", email: "akhilatungachela@gmail.com", linkedin: "https://www.linkedin.com/in/akhila-tungachela" },
        { name: "Nivedita M", email: "maddunivedita@gmail.com", linkedin: "https://www.linkedin.com/in/nivedita-maddu" },
        { name: "M. Prashasti", email: "prashastim0412@gmail.com", linkedin: "https://www.linkedin.com/in/prashasti-mahankali-b48768333" },
        { name: "Sk. Almas Sania", email: "almassaniashaik06@gmail.com", linkedin: "https://www.linkedin.com/in/shaik-almas-sania-a134bb36a" },
        { name: "Vadlakonda Abhiram", email: "abhivadlakonda2333@gmail.com", linkedin: "https://www.linkedin.com/in/abhi-abhi-8232ba240" },
      ],
    },
    {
      team: "Design",
      people: [
        { name: "Sunki Sanjali Reddy", email: "sanjalireddysunki06@gmail.com", linkedin: "https://www.linkedin.com/in/sanjali-reddy-79b53b326" },
        { name: "S. Akhil", email: "joshuasrirangam@gmail.com", linkedin: "https://www.linkedin.com/in/akhil-joshua" },
        { name: "Harshith Gangisetty", email: "harshithgangisetty7@gmail.com", linkedin: "https://www.linkedin.com/in/gangisetty-harshith-5a40ab364" },
      ],
    },
    {
      team: "Creative",
      people: [
        { name: "A. Blessy Karen", email: "blessykaren07@gmail.com", linkedin: "https://www.linkedin.com/in/blessy-karen-amudala-403825326" },
        { name: "P. Akhilesh", email: "p.akhil3431@gmail.com", linkedin: "https://www.linkedin.com/in/pasham-akhilesh-yadav-26b372339" },
        { name: "P. Anirvaa", email: "anirvaa19@gmail.com", linkedin: "https://www.linkedin.com/in/anirvaa-pitla-49a18b329/" },
        { name: "C. Akshita", email: "akshitac.2020@gmail.com", linkedin: "https://www.linkedin.com/in/akshitac-chatharasupalli-22/" },
        { name: "Madhav Sampreet Tejomurtula", email: "mstejomurtula@gmail.com", linkedin: "https://www.linkedin.com/in/madhavsampreettejomurtula" },
      ],
    },
    {
      team: "Coding",
      people: [
        { name: "Thipparthi Nikhil Reddy", email: "thipparthinikhilreddy4445@gmail.com", linkedin: "https://www.linkedin.com/in/nikhil-reddy-thipparthi-802724297" },
        { name: "Nagolu Tejesh Reddy", email: "tejesh.nagolu@gmail.com", linkedin: "https://www.linkedin.com/in/tejeshrn/" },
        { name: "Anikalla Sarika Reddy", email: "sarikareddyanikalla178@gmail.com", linkedin: "https://www.linkedin.com/in/anikalla-sarika-reddy-809428292/" },
        { name: "Kolani Rishidhar Reddy", email: "kolanirishidharreddy22@gmail.com", linkedin: "https://www.linkedin.com/in/rishidhar22" },
        { name: "Devasani Bharath", email: "devasanibharath6@gmail.com", linkedin: "https://www.linkedin.com/in/bharath-devasani-68042b295" },
        { name: "Madeehah", email: "madeehah114@gmail.com", linkedin: "https://www.linkedin.com/in/madeehah-khanam-50498834b/" },
        { name: "Miryala Shashipreetham", email: "miryalashashi.preetham@gmail.com", linkedin: "https://www.linkedin.com/in/shashipreethammiryala" },
        { name: "Vedasi Balla", email: "bvedasichowdary@gmail.com", linkedin: "https://www.linkedin.com/in/vedasi-balla-454337283/" },
      ],
    },
    ] as { team: string; people: Volunteer[] }[],
  },
};

/** Every year's team, newest first. The first is shown when the page opens. */
export const TEAMS: readonly TeamData[] = [TEAM_2025_26, ...ARCHIVE_TEAMS];

/** This year's team. */
export const TEAM = TEAMS[0];
