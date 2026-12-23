import type { SkillId } from "./skills";

type ImageSize = { width: number; height: number };

type ProjectLink = { label: string; url: string };

export type ProjectMetric = {
  value: string;
  label: string;
  context: string;
};

export type ForecastYear = {
  revenue: number;
  operatingProfit: number;
  cashFlow: number;
};

export type ContentBlock =
  | { type: "forecast"; years: ForecastYear[] }
  | { type: "text"; text: string }
  | { type: "list"; items: string[] }
  | {
      type: "image";
      src: string;
      alt: string;
      caption?: string;
      size?: ImageSize;
    }
  | {
      type: "comparison";
      width: number;
      height: number;
      screens: { src: string; alt: string; label: string }[];
    }
  | ({ type: "link" } & ProjectLink);

export type Project = {
  slug: string;
  title: string;
  summary: string;
  cover: string;
  coverAlt?: string;
  coverSize?: ImageSize;
  metrics?: ProjectMetric[];
  featuredOrder?: number;
  // A preview is still public. Omit private projects from this array.
  preview?: boolean;
  overview: string;
  info: { label: string; value: string }[];
  contributions: { title: string; description: string }[];
  skills: SkillId[];
  sections: { title: string; blocks: ContentBlock[] }[];
  outputs: ProjectLink[];
};

export type ProjectCardData = Pick<
  Project,
  "slug" | "title" | "summary" | "cover" | "skills" | "preview"
>;

export const projects: Project[] = [
  {
    slug: "gcare",
    title: "GCare",
    cover: "/images/gcare-cover-hd.jpg",
    coverAlt:
      "GCare’s mobile gear care catalog alongside boxing gloves and training equipment",
    featuredOrder: 1,
    summary:
      "I led a team of four to design a cleaning service for martial arts gear and modeled its first five years of operations.",
    overview:
      "When can I get my gloves cleaned and still have them back for my next session? That question shaped GCare, a mobile service concept for people who train regularly. In our first five interviews, three people ranked gear hygiene above managing their training load. I used that finding to narrow the problem we wanted to solve.",
    info: [
      { label: "Role", value: "Team Lead" },
      { label: "Team", value: "4 members" },
      { label: "Period", value: "2026" },
      { label: "Stage", value: "Tested prototype" },
    ],
    contributions: [
      {
        title: "Defining the product",
        description:
          "I proposed the original idea and took on product owner responsibilities. I chose to focus first on students and young professionals around Universitas Indonesia who train regularly and own their gear. They need to know how each item will be treated, what it costs, and when it will be ready.",
      },
      {
        title: "Choosing what to build first",
        description:
          "I proposed most of the features and prioritized seven essentials for the first release. I kept scheduling and order tracking in scope and deferred bulk bookings for gyms. My teammates helped turn those decisions into a working prototype.",
      },
      {
        title: "Planning how the service could grow",
        description:
          "I built most of our planning workbook, connecting customer segments and feature priorities to pricing, cost estimates, and a rollout plan. We planned to test individual orders around campus before offering regular pickups to gyms.",
      },
    ],
    skills: [
      "product",
      "prioritization",
      "roadmap",
      "modeling",
      "strategy",
      "research",
    ],
    sections: [
      {
        title: "Finding the drop-off point",
        blocks: [
          {
            type: "text",
            text: "We tested three versions of the prototype. In the first round, three of four participants struggled to find GCare Point, our drop-off location. The screen offered a choice between pickup and drop-off, but people couldn’t tell how far they would have to travel.",
          },
          {
            type: "text",
            text: "We added a map, opening hours, and the estimated distance right where people choose how to hand over their gear. We also made the map available from the home screen and order details.",
          },
          {
            type: "comparison",
            width: 390,
            height: 844,
            screens: [
              {
                label: "Before",
                src: "/images/gcare-handoff-before.png",
                alt: "GCare handoff options with a short location description and no map",
              },
              {
                label: "After",
                src: "/images/gcare-handoff-after.png",
                alt: "Updated handoff screen with the GCare Point map, distance, opening hours, and directions",
              },
            ],
          },
          {
            type: "text",
            text: "In the final Maze test, all five participants found GCare Point in an average of 8.6 seconds. One person still hesitated over where to tap and found the button a little small.",
          },
        ],
      },
      {
        title: "Launch roadmap",
        blocks: [
          {
            type: "text",
            text: "I planned the first year around a simple promise. Customers should have their gear back before their next training session. We would start with a small paid launch around campus and aim to return at least 90% of orders on time. If we missed that target, we’d limit bookings and address drying times and delivery routes before expanding to gyms.",
          },
          {
            type: "image",
            src: "/images/gcare-roadmap-hd.jpg",
            alt: "GCare’s first-year roadmap from MVP preparation to a paid launch and community rollout, with targets and responses to delivery, pricing, and gear care risks",
            caption:
              "Our proposed launch criteria included 60 paying customers in month four and a contribution of at least IDR 25,000 per order by month seven.",
          },
        ],
      },
      {
        title: "Five-year forecast",
        blocks: [
          {
            type: "text",
            text: "How much cash would we need to keep the service running as we grew? I modeled orders from individual customers and gyms alongside staffing, delivery, and equipment costs. In our base case, annual operating profit turned positive in year three, but opening new outlets still put pressure on cash flow.",
          },
          {
            type: "forecast",
            // B09_Mastersheets, Financial Projection: annual totals in IDR.
            years: [
              {
                revenue: 59847719,
                operatingProfit: -80978778,
                cashFlow: -95463465,
              },
              {
                revenue: 349546968,
                operatingProfit: -51718658,
                cashFlow: -167932499,
              },
              {
                revenue: 852766687,
                operatingProfit: 22984181,
                cashFlow: -216108291,
              },
              {
                revenue: 1616129887,
                operatingProfit: 154586848,
                cashFlow: -141164269,
              },
              {
                revenue: 2690957302,
                operatingProfit: 353836481,
                cashFlow: 226989970,
              },
            ],
          },
          {
            type: "text",
            text: "The model projected a peak funding gap of IDR 276.93 million in month 30. Cumulative cash flow would turn positive in month 55. That gap made the timing of each new outlet a key part of the plan.",
          },
          {
            type: "image",
            src: "/images/gcare-forecast-hd.jpg",
            alt: "GCare’s five-year financial model with cumulative cash flow, payback periods, pricing assumptions, and customer acquisition costs",
            caption:
              "The model projects a pre-tax net present value of IDR 50.50 million at a 15% discount rate. These estimates describe a proposed service.",
          },
        ],
      },
    ],
    outputs: [
      {
        label: "Visit the landing page",
        url: "https://ilh4msh.github.io/GCare-landingpage/",
      },
      { label: "View the presentation (PDF)", url: "/GCare-presentation.pdf" },
      {
        label: "Explore the product planning workbook (Google Sheets)",
        url: "https://docs.google.com/spreadsheets/d/1ZCXQSPMZMIKRPv0dwVUi5S7N9jvwWfwyatfqApDthrY/edit",
      },
      {
        label: "Try the GCare prototype in Figma",
        url: "https://www.figma.com/proto/GZvz71cFNOUIDYWKmo5bPL/GCare?node-id=3300-6130&t=p3Lxx4X8fEJrRZqX-1&scaling=scale-down&content-scaling=fixed&page-id=3300%3A5136&starting-point-node-id=3300%3A6130",
      },
    ],
  },
  {
    slug: "astranauts",
    title: "Astranauts",
    cover: "/images/astranauts-fleetplus.jpg",
    coverAlt:
      "FleetPlus dashboards for credit assessment and fleet maintenance",
    featuredOrder: 2,
    summary:
      "As Team Trackover’s business analyst, I estimated what FleetPlus would cost and proposed a 24-month rollout for Astra UD Trucks.",
    overview:
      "Could the same truck data help a fleet manager plan maintenance and a lender assess a financing request? For Astranauts 2026, our team proposed FleetPlus. Fleet Trust would flag maintenance needs, while Fleet Score would give underwriters an additional way to assess credit risk.",
    info: [
      { label: "Role", value: "Business Analyst" },
      { label: "Team", value: "Trackover (5 members)" },
      { label: "Period", value: "2026" },
      { label: "Stage", value: "Competition proposal" },
    ],
    contributions: [
      {
        title: "Shaping the solution with the team",
        description:
          "Building on Angelin’s analysis of the problem, we explored ways to use truck operating data. I helped define which features would be useful to fleet managers and underwriters, then worked out what it would take to deliver them.",
      },
      {
        title: "Building the business case",
        description:
          "I built the implementation workbook from scratch. I estimated costs for each phase and modeled potential revenue from subscriptions, spare parts, and maintenance services. My estimate for the first six months of development was IDR 553.24 million.",
      },
      {
        title: "Planning the rollout",
        description:
          "I mapped out the work for both products, defined milestones, and identified risks and success measures. I turned that analysis into the implementation section of our pitch deck.",
      },
    ],
    skills: ["analysis", "modeling", "roadmap", "risk", "requirements"],
    sections: [
      {
        title: "Designing the pilot",
        blocks: [
          {
            type: "text",
            text: "I proposed a three-month pilot at 3–5 distributors after six months of development. Underwriters would keep their existing decision process and compare their assessments with Fleet Score’s recommendations. That would let the team evaluate the model before relying on it for lending decisions.",
          },
          {
            type: "image",
            src: "/images/astranauts-roadmap.jpg",
            alt: "Parallel development of Fleet Score and Fleet Trust, followed by a joint pilot and a limited rollout through month 15",
            caption:
              "Slide 19 shows the first 15 months. The workbook extends the plan through month 24, with expansion to 20–30 distributors contingent on pilot feedback and adoption.",
          },
        ],
      },
      {
        title: "Explaining the score",
        blocks: [
          {
            type: "text",
            text: "A credit score is hard to use if the person reviewing it can’t explain why it changed. I proposed testing the explanations with underwriters during development. My target was for at least 80% to understand the reasons behind a score without extra help.",
          },
          {
            type: "image",
            src: "/images/astranauts-risk.jpg",
            alt: "Proposed responses to data quality and trust risks, alongside adoption and engagement targets for both products",
            caption:
              "Slide 20 pairs implementation risks with proposed safeguards and targets for the pilot.",
          },
        ],
      },
    ],
    outputs: [
      {
        label: "Explore the implementation workbook (Google Sheets)",
        url: "https://docs.google.com/spreadsheets/d/19rrNBlaveG-aYKNI-Y_wvPH4mocl1z6oACalAlYJJoo/edit",
      },
      {
        label: "View the Trackover presentation (PDF)",
        url: "https://drive.google.com/file/d/1LXHXy-c7nfu9tRQUAzfrc4oGJTRIazrU/view?usp=drivesdk",
      },
    ],
  },
  {
    slug: "peringatan-darurat",
    title: "Safe Alert",
    cover: "/images/safe-alert-award.jpg",
    coverAlt:
      "Team Merge Conflict holding the third-place trophy and award at the 2026 Cikarang Innovate Code Up Hackathon",
    coverSize: { width: 1200, height: 1600 },
    featuredOrder: 3,
    summary:
      "I designed a way for people to respond to building alarms from their phones. Our team placed third at the 2026 Cikarang Innovate Code Up Hackathon.",
    overview:
      "A building alarm can tell people to evacuate. How does someone trapped inside tell staff they can’t get out? Our team started by exploring how people with hearing or vision loss receive emergency alerts. As we mapped the experience, we saw a gap that affected everyone in the building. The alarm only went one way.",
    info: [
      { label: "Role", value: "Product Manager" },
      { label: "Team", value: "Merge Conflict (3 members)" },
      { label: "Event", value: "Cikarang Innovate Code Up 2026" },
      { label: "Result", value: "3rd of 10 finalist teams" },
    ],
    contributions: [
      {
        title: "Designing the reporting flow",
        description:
          "I proposed giving occupants a way to respond directly from the alert. I defined three status options so people could report that they were safe, evacuating, or trapped. Someone still inside could tell staff what was blocking their exit.",
      },
      {
        title: "Making alerts easier to notice",
        description:
          "I translated our accessibility research into requirements for sound, vibration, and visual cues. Combining them gave people more than one way to notice an alert.",
      },
      {
        title: "Planning the next release",
        description:
          "I created a three-stage implementation roadmap and developed a business model for building operators. In our pitch deck, I showed the judges how we could move from a hackathon prototype to an institutional pilot.",
      },
    ],
    skills: ["product", "research", "requirements", "roadmap", "strategy"],
    sections: [
      {
        title: "Two-way alerts",
        blocks: [
          {
            type: "text",
            text: "In the web dashboard, an operator selects a building and incident type, writes instructions, and sends an alert. Staff can monitor incoming responses from the same dashboard.",
          },
          {
            type: "image",
            src: "/images/safe-alert-dashboard.png",
            alt: "Safe Alert operator dashboard with a building selector, incident type, and fields for an alert title and evacuation instructions",
            caption: "The operator’s view in the web prototype.",
            size: { width: 864, height: 438 },
          },
          {
            type: "text",
            text: "The mobile app puts the response buttons directly below the operator’s instructions. Selecting “Trapped” opens a field for details, such as a locked door or smoke in a corridor. After sending a report, the user sees their status and can open the evacuation map.",
          },
          {
            type: "comparison",
            width: 373,
            height: 800,
            screens: [
              {
                label: "Receive an alert",
                src: "/images/safe-alert-notification.jpg",
                alt: "Mobile alert showing an evacuation message and buttons to report safe, evacuating, or trapped",
              },
              {
                label: "Confirm status",
                src: "/images/safe-alert-status.jpg",
                alt: "Confirmation of a safe status with emergency contacts and the building’s evacuation map",
              },
            ],
          },
        ],
      },
      {
        title: "Implementation roadmap",
        blocks: [
          {
            type: "text",
            text: "The prototype relies on an internet connection. I planned the first phase around stabilizing the alert and reporting flow, with emergency drills as a way to test it. The next two phases would add live location tracking and a backup channel for network outages.",
          },
          {
            type: "image",
            src: "/images/safe-alert-roadmap.jpg",
            alt: "Proposed development roadmap for 2026 and 2027 covering stabilization, real-time tracking, and offline reliability",
            caption:
              "We estimated IDR 16.3 million in development costs across the three proposed phases.",
          },
        ],
      },
    ],
    outputs: [
      {
        label: "View the pitch deck (PDF)",
        url: "https://drive.google.com/file/d/1kOtA9nGX953U7EbrGOxeU1HDt90vamDH/view?usp=drivesdk",
      },
      {
        label: "Explore the mobile app on GitHub",
        url: "https://github.com/Merge-Conflict-Astra-Hackathon/SafeAlert_Mobile",
      },
      {
        label: "Explore the web dashboard on GitHub",
        url: "https://github.com/Merge-Conflict-Astra-Hackathon/SafeAlert_Web",
      },
    ],
  },
  {
    slug: "susun-jadwal",
    title: "Susun Jadwal",
    cover: "/images/susun-jadwal-home.png",
    coverAlt:
      "Susun Jadwal landing page with a weekly timetable and illustrated course registration alerts.",
    coverSize: { width: 1819, height: 939 },
    featuredOrder: 4,
    summary:
      "As Product Manager for Susun Jadwal at RISTEK, I prioritize features that help students plan their courses at Universitas Indonesia. Phase 2 is in progress.",
    metrics: [
      {
        value: "6,463",
        label: "Monthly active users",
        context: "Second-semester course registration, 2025/26.",
      },
      {
        value: "37.31%",
        label: "Drop-off before saving",
        context:
          "Users who opened the schedule builder but didn’t save a schedule.",
      },
      {
        value: "60.9%",
        label: "Never compared schedules",
        context: "Share of respondents who had never used the comparison tool.",
      },
    ],
    overview:
      "Susun Jadwal helps students plan their week before course registration. A class might fit on its own but clash with another choice. We wanted students to see the whole week as they picked classes and compare alternatives before committing to a schedule.",
    info: [
      { label: "Role", value: "Product Manager" },
      { label: "Team", value: "RISTEK Fasilkom UI" },
      { label: "Status", value: "Phase 2 in progress" },
    ],
    contributions: [
      {
        title: "Finding where planning gets difficult",
        description:
          "I used survey feedback and usage data to identify two priorities. Students needed a way to spot conflicts earlier, and many had never tried the existing comparison tool.",
      },
      {
        title: "Turning feedback into requirements",
        description:
          "I helped define what students should see as they select classes and where they should be able to compare schedules. I worked with the team to decide which changes to tackle first.",
      },
    ],
    skills: ["product", "requirements", "prioritization"],
    sections: [
      {
        title: "Phase 1 · Preview and compare",
        blocks: [
          {
            type: "text",
            text: "The first phase focused on two changes to the planning flow.",
          },
          {
            type: "list",
            items: [
              "A weekly preview updates as students choose classes, making conflicts visible before they save.",
              "A comparison button on the schedule detail page lets students view two timetables side by side.",
            ],
          },
        ],
      },
      {
        title: "Phase 2 · In progress",
        blocks: [
          {
            type: "text",
            text: "The next phase focuses on making it easier to revise a schedule. Planned features include autosave, undo and the option to add personal commitments alongside classes. We’re also exploring a schedule builder that suggests combinations based on course choices and preferences.",
          },
        ],
      },
    ],
    outputs: [
      {
        label: "Visit Susun Jadwal (site may be temporarily unavailable)",
        url: "https://susunjadwal.cs.ui.ac.id/",
      },
    ],
  },
  {
    slug: "ui-student-preneurs",
    title: "UISP 26",
    cover: "/images/uisp-home.png",
    coverAlt:
      "The 16th UI Studentpreneurs homepage with a menu of registration options.",
    coverSize: { width: 1825, height: 934 },
    summary:
      "A year after my first conversation with UI Studentpreneurs, I reached out again. This time, I brought them on as a COMPFEST 18 client and managed their website project.",
    overview:
      "UI Studentpreneurs is a national entrepreneurship event organized by the student executive board of Universitas Indonesia’s Faculty of Economics and Business. For its 16th edition, the website helps visitors explore the business competition, seminar and summit, check the schedule and find the right registration link.",
    info: [
      { label: "Role", value: "Project Manager" },
      { label: "Team", value: "COMPFEST 18" },
      { label: "Client", value: "UI Studentpreneurs" },
      { label: "Status", value: "Live" },
    ],
    contributions: [
      {
        title: "Following up a year later",
        description:
          "During COMPFEST 17, I offered to help the organizers with their website. They didn’t need support at the time. When I contacted them again the following year, they were interested. I brought the project to COMPFEST 18 and worked with the organizers to define the brief.",
      },
      {
        title: "Planning the work",
        description:
          "I turned the brief into a work breakdown structure (WBS) so the design and development teams could see which tasks each deliverable involved. I used that plan to track progress between client meetings.",
      },
      {
        title: "Reviewing the website with the organizers",
        description:
          "I coordinated reviews with the organizers, checked the work against their requirements and followed up with designers and developers on the changes they requested.",
      },
    ],
    skills: [
      "business",
      "project",
      "requirements",
      "communication",
      "documentation",
    ],
    sections: [
      {
        title: "The live website",
        blocks: [
          {
            type: "image",
            src: "/images/uisp-theme.png",
            size: { width: 1822, height: 928 },
            alt: "The event theme in copper lettering over a navy cloud pattern.",
            caption:
              "The theme for the 16th edition asks young entrepreneurs how they can turn ideas into action amid uncertainty.",
          },
          {
            type: "image",
            src: "/images/uisp-competition.png",
            size: { width: 1828, height: 933 },
            alt: "Business Model Canvas Competition page with a Register Now button beneath the description.",
            caption:
              "Teams can read the competition brief and go straight to registration from the same page.",
          },
        ],
      },
    ],
    outputs: [
      {
        label: "Visit the UI Studentpreneurs website",
        url: "https://www.uispreneur.com/",
      },
    ],
  },
  {
    slug: "tis-ft-ui",
    title: "TIS FTUI 2026",
    cover: "/images/tis-home.png",
    coverAlt:
      "TIS FTUI 2026 homepage with a group photo and a link to learning modules.",
    coverSize: { width: 1852, height: 954 },
    summary:
      "I managed the TIS FTUI website for COMPFEST 18, mentored a teammate on running client meetings and kept delivery on track as the scope grew.",
    overview:
      "Technique Informal School (TIS) is a student organization at Universitas Indonesia’s Faculty of Engineering that offers free classes for children. Its website introduces the people behind the program and gives visitors access to learning materials.",
    info: [
      { label: "Role", value: "Project Manager" },
      { label: "Team", value: "COMPFEST 18" },
      { label: "Client", value: "TIS FTUI" },
      { label: "Status", value: "Live" },
    ],
    contributions: [
      {
        title: "Handing over client meetings",
        description:
          "TIS FTUI was my first project leading the IT project management team within COMPFEST 18’s Business Development division. I ran the initial client meetings to show a teammate how to lead them, then handed over that responsibility for the rest of the project.",
      },
      {
        title: "Turning the brief into a work plan",
        description:
          "I created a work breakdown structure (WBS) that mapped each deliverable to specific tasks. I used it to track progress between meetings and review the website against the client’s brief.",
      },
      {
        title: "Coordinating project documentation",
        description:
          "I guided staff through preparing quotes and invoices. I also worked with the developers on a memorandum of understanding for the project.",
      },
    ],
    skills: [
      "project",
      "requirements",
      "communication",
      "mentoring",
      "documentation",
    ],
    sections: [
      {
        title: "Managing a change in scope",
        blocks: [
          {
            type: "text",
            text: "When TIS FTUI added requirements outside the original brief, I called a meeting to clarify the request. We looked at what the designers would need to change and how that would affect the developers’ workload.",
          },
          {
            type: "text",
            text: "Once we agreed on the additional work, I updated the WBS to reflect the revised schedule. I reviewed the team’s work against the updated requirements, and we delivered everything on time, including the new requests.",
          },
        ],
      },
      {
        title: "The live website",
        blocks: [
          {
            type: "image",
            src: "/images/tis-tala.png",
            size: { width: 1846, height: 939 },
            alt: "Tala introduces herself in a speech bubble over an illustrated forest.",
            caption:
              "Visitors can select any character in the forest to read a short introduction.",
          },
          {
            type: "image",
            src: "/images/tis-history.png",
            size: { width: 1825, height: 931 },
            alt: "An illustrated timeline of TIS FTUI milestones starting in 2005.",
            caption:
              "The timeline traces the program’s growth from its beginnings in Depok to new communities.",
          },
        ],
      },
    ],
    outputs: [
      { label: "Visit the TIS FTUI website", url: "https://www.tis-ftui.com/" },
    ],
  },
  {
    slug: "pmb-ui",
    title: "PMB 26",
    cover: "/images/pmb-home.png",
    coverAlt:
      "PMB Fasilkom 2026 homepage featuring two otters in a seashell on an illustrated beach.",
    coverSize: { width: 1831, height: 940 },
    summary:
      "I managed the PMB Fasilkom UI website at RISTEK. We released it in two stages so new students could access assignments and schedules sooner.",
    overview:
      "Penerimaan Mahasiswa Baru (PMB) welcomes incoming students to Universitas Indonesia’s Faculty of Computer Science. The website introduces students to campus and guides them through orientation. As the start date approached, the organizers needed to use the site while some features were still in development.",
    info: [
      { label: "Role", value: "Project Manager" },
      { label: "Team", value: "RISTEK Fasilkom UI" },
      { label: "Client", value: "PMB Fasilkom UI" },
      { label: "Status", value: "Completed" },
    ],
    contributions: [
      {
        title: "Taking on the PMB website",
        description:
          "When RISTEK’s board announced the available projects, I put my name forward for PMB. I secured the project through that internal process and became the point of contact for the orientation committee.",
      },
      {
        title: "Choosing what had to be ready first",
        description:
          "I worked with the committee and developers to identify what students needed from day one. They needed to find activities, see their assignments and check deadlines. The leaderboard could wait without holding up any of those tasks.",
      },
      {
        title: "Agreeing on two releases",
        description:
          "The committee, developers and I agreed to launch in two stages. I coordinated the work for each release, reviewed progress with the organizers and followed up on their feedback through the final handoff.",
      },
    ],
    skills: ["project", "prioritization", "requirements", "communication"],
    sections: [
      {
        title: "What shipped in each release",
        blocks: [
          {
            type: "list",
            items: [
              "Release 1 included the homepage, activities, assignments and orientation timeline. The committee could start sharing tasks and dates with incoming students.",
              "Release 2 added the leaderboard and wrapped up the remaining work on the site.",
            ],
          },
        ],
      },
      {
        title: "A student’s view of PMB",
        blocks: [
          {
            type: "image",
            src: "/images/pmb-values.png",
            size: { width: 1827, height: 937 },
            alt: "Three illustrated bubbles labeled Inclusive, Supportive and Connected.",
            caption:
              "The orientation page introduces the values students can expect to see in their new community.",
          },
          {
            type: "image",
            src: "/images/pmb-facilities.png",
            size: { width: 1825, height: 934 },
            alt: "Fasilkom UI facilities guide with photos of the student lounge, a classroom and a computer lab.",
            caption:
              "Photos and short descriptions help students recognize spaces they’ll use on campus before their first visit.",
          },
        ],
      },
    ],
    outputs: [
      {
        label: "Visit the PMB Fasilkom UI website",
        url: "https://pmb.cs.ui.ac.id/",
      },
    ],
  },
];

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
