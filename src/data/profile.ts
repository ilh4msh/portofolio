import type { SkillId } from "./skills";

export const profile = {
  name: "Ilham Shahputra Hasim",
  location: "Depok, Indonesia",
  photo: "/images/ilham-shahputra-hasim.png",
  focus: "Product Management & Project Management",
  bio: "I’m an Information Systems student at Universitas Indonesia. At RISTEK, I help decide what to improve next in Susun Jadwal. At COMPFEST, I work with clients and developers to plan and build websites.",
  approach: {
    lead: "Questions I ask",
    phrases: [
      "Who are we building for?",
      "Where do people get stuck?",
      "What should we tackle first?",
      "What can we test early?",
      "How will we know it works?",
    ],
  },
  cvUrl: "/CV-Ilham-Shahputra-Hasim.pdf",
  socials: {
    Email: "mailto:Ilhamputrahasim@gmail.com",
    LinkedIn: "https://www.linkedin.com/in/ilham-shahputra-hasim",
    Instagram: "https://www.instagram.com/ilh4msh/",
  },
};

export type Experience = {
  role: string;
  organization: string;
  period: string;
  contributions: string[];
  skills: SkillId[];
  projectSlugs?: string[];
};

export const achievements = [
  {
    label: "3rd place · Cikarang Innovate Code Up Hackathon 2026",
    project: "peringatan-darurat",
  },
];

export const experiences: Experience[] = [
  {
    role: "Product & Project Management Team Member",
    organization: "RISTEK Fasilkom UI",
    period: "2026 – Present",
    contributions: [
      "As Product Manager for Susun Jadwal, I prioritized schedule previews and side-by-side comparisons. I’m now working on Phase 2, which focuses on editing and personalizing schedules.",
      "Managed two releases of the PMB Fasilkom UI 2026 website so organizers could share assignments and schedules before the leaderboard was ready.",
      "Gather requirements for another client project.",
      "Develop the product management curriculum for RISTEK’s Summer Event. This includes case studies for over 40 applicants and practical exercises and a final project for about 20 participants.",
    ],
    skills: ["product", "project", "requirements", "prioritization"],
    projectSlugs: ["susun-jadwal", "pmb-ui"],
  },
  {
    role: "Business Development Staff",
    organization: "COMPFEST 18",
    period: "2026 – Present",
    contributions: [
      "Lead IT project management within Business Development, guiding staff through project planning, client meetings and reviews.",
      "Followed up with UI Studentpreneurs (FEB UI) a year after my first approach, secured the website project and managed it through launch.",
      "Managed the TIS FTUI website through a change in scope and delivered it on the revised schedule.",
      "Translate client requests into tasks for the IT Development team and check that the planned work meets each client’s expectations.",
    ],
    skills: ["business", "project", "communication", "mentoring"],
    projectSlugs: ["ui-student-preneurs", "tis-ft-ui"],
  },
  {
    role: "Business Development Staff",
    organization: "COMPFEST 17",
    period: "2025 – 2026",
    contributions: [
      "Helped senior staff identify and approach prospective clients, bringing in one project.",
      "First approached UI Studentpreneurs about website support. That conversation led to a project the following year during COMPFEST 18.",
      "Worked with the client and the IT Development team to clarify requirements, agree on deliverables, and resolve issues during development.",
    ],
    skills: ["business", "communication", "requirements"],
  },
  {
    role: "Volunteer Math Mentor",
    organization: "Ajak Gerak",
    period: "2025",
    contributions: [
      "Helped more than 40 students prepare for the math section of Indonesia’s university entrance exam (SNBT).",
      "Mentored a group of five students, tracking individual progress and adapting lessons to the concepts each student found difficult.",
      "Led discussions where students worked through problems together and built confidence in their reasoning.",
    ],
    skills: ["mentoring", "communication", "adaptability"],
  },
  {
    role: "Robotics Team Member",
    organization: "ROBOTIK UPN “Veteran” Jakarta",
    period: "2023 – 2024",
    contributions: [
      "Designed and built a sumo robot with the team, from mechanical assembly to programming and system testing.",
      "Tested the robot against competition requirements and worked with teammates to diagnose and fix technical issues.",
    ],
    skills: ["programming", "testing", "problemSolving"],
  },
  {
    role: "Election Supervisory Committee Member",
    organization: "PEMIRA UPNVJ",
    period: "2023",
    contributions: [
      "Designed a process for students to report election violations and for the committee to review complaints.",
      "Drafted rules and procedures for handling violations and resolving election disputes.",
      "Investigated reports, documented findings, and tracked follow-up actions.",
    ],
    skills: ["documentation", "detail", "problemSolving"],
  },
  {
    role: "Science Club President",
    organization: "KIR SMA Negeri 1 Cibinong",
    period: "2022 – 2023",
    contributions: [
      "Led research planning for the school science club and tracked members’ progress.",
      "Mentored students as they developed their research projects and worked through setbacks.",
      "Organized visits to universities and research institutes so members could see how researchers work.",
    ],
    skills: ["project", "mentoring", "problemSolving"],
  },
];
