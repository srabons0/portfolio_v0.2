// All editable content lives here. Facts come from the resume only.
export type Group = {
  Frontend: string[];
  Backend: string[];
  Database: string[];
  Tools: string[];
};
export type Project = {
  slug: string;
  title: string;
  status: "live" | "concept";
  statusLabel: string;
  desc: string;
  overview: string;
  role: string;
  features: string[];
  stack: Group;
  cover: string;
  links: { label: string; href: string }[]; // empty for concepts: no fake URLs
};

// TODO: fill in WhatsApp and Facebook. Empty values show a disabled "Coming soon" card, never a dead link.
export const socials = {
  linkedin: "https://www.linkedin.com/in/sadman-sakid",
  email: "sadmansakid8@gmail.com",
  whatsapp: "8801882034254", // TODO: digits with country code, no + or spaces. Bangladesh is 880, e.g. 8801XXXXXXXXX
  facebook: "https://www.facebook.com/share/1A1Y5v2kFE/", // TODO: full profile URL, e.g. https://www.facebook.com/your.name
};
const wa = socials.whatsapp.replace(/\D/g, "");
// TODO: "response" lines are placeholders. Edit them to match how fast you really reply.
export const connectCards = [
  {
    key: "linkedin",
    name: "LinkedIn",
    best: "Best for recruiters and job opportunities.",
    value: "in/sadman-sakid",
    response: "Usually replies in 1 to 2 days",
    href: socials.linkedin,
  },
  {
    key: "email",
    name: "Email",
    best: "Best for detailed messages and sending documents.",
    value: socials.email,
    response: "Usually replies within a day",
    href: `mailto:${socials.email}`,
  },
  {
    key: "whatsapp",
    name: "WhatsApp",
    best: "Best for quick questions and scheduling a call.",
    value: wa ? `+${wa}` : "Number not added yet",
    response: "Usually replies within a few hours",
    href: wa ? `https://wa.me/${wa}` : "",
  },
  {
    key: "facebook",
    name: "Facebook",
    best: "Best for a personal message or to see who I am.",
    value: socials.facebook
      ? socials.facebook.replace(/^https?:\/\/(www\.)?facebook\.com\//, "")
      : "Profile not added yet",
    response: "Usually replies in 1 to 2 days",
    href: socials.facebook,
  },
];

const NOT_LIVE = "Concept – not live";
export const data = {
  name: "Sadman Sakid Srabon", // TODO: resume says "Sadman Sakid"; confirm the full name you want displayed
  short: "Sadman Sakid",
  role: "Full Stack Web Developer",
  tagline: "From the database and APIs to deployment.",
  gate: [
    ["Role", "Full Stack Web Developer"],
    ["Based in", "Dhaka, Bangladesh"],
    ["Core stack", "React, Next.js, Node.js, MongoDB"],
    ["Open to", "Full-time or contract, Dhaka or remote"],
  ] as [string, string][],
  location: "Dhaka, Bangladesh",
  email: socials.email,
  github: "https://github.com/srabons0",
  linkedin: socials.linkedin,
  about:
    "I'm Sadman, a full stack web developer from Dhaka. I build complete web applications with React, Next.js, TypeScript, Node.js and MongoDB, from the database and APIs to deployment, with secure role-based login, Stripe payments and admin dashboards. I'm looking for full stack, frontend or backend roles, in Dhaka or remote.",
  chips: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Firebase",
    "Stripe",
    "Tailwind CSS",
  ],
  skills: {
    Frontend: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js (App Router)",
      "Tailwind CSS",
      "DaisyUI",
      "Vite",
      "Framer Motion",
      "GSAP",
      "Swiper",
    ],
    Backend: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Axios",
      "JWT",
      "NextAuth.js",
    ],
    "Database & Auth": [
      "MongoDB Atlas",
      "Mongoose",
      "Firebase",
      "Firestore",
      "OAuth",
      "Role-based access (RBAC)",
    ],
    "Payments & Data": [
      "Stripe",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Recharts",
      "Chart.js",
      "Leaflet",
    ],
    Tools: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "Netlify"],
  } as Record<string, string[]>,
  deployTargets: 2, // Vercel + Netlify, from the resume
  projects: [
    {
      slug: "everyday-wears",
      title: "Everyday Wears",
      status: "live",
      statusLabel: "Live",
      desc: "Full-stack fashion store: filters, cart, wishlist, Stripe or cash-on-delivery checkout and an admin dashboard.",
      overview:
        "A men's and women's fashion store built end to end. Customers browse, filter and sort products, keep a cart and wishlist, and check out with Stripe or cash on delivery. Admins manage products, orders and customers from a dashboard with revenue and order charts.",
      role: "Designed, built and deployed the whole app on my own.",
      features: [
        "Men's and women's collections with search and sorting",
        "Filters by category, size, color, rating and price",
        "Persistent cart, wishlist and checkout with Stripe or cash on delivery",
        "Order management",
        "Google login with NextAuth.js, protected routes, separate customer and admin roles",
        "Admin dashboard with Recharts for revenue and order statistics",
        "Product, order and customer management, and a fashion blog",
      ],
      stack: {
        Frontend: [
          "Next.js (App Router)",
          "Tailwind CSS",
          "DaisyUI",
          "Zustand",
          "TanStack Query",
          "Framer Motion",
          "GSAP",
          "Swiper",
          "Recharts",
        ],
        Backend: ["NextAuth.js (Google login)", "Stripe", "Cash on delivery"],
        Database: ["MongoDB Atlas"],
        Tools: ["Git", "GitHub", "Netlify"],
      },
      cover: "https://i.ibb.co.com/cS3p0zhZ/Screenshot-2026-11-28-181721.png", // TODO: replace with a real screenshot
      links: [
        { label: "Live demo", href: "https://everydaywears.netlify.app" },
        {
          label: "Source code",
          href: "https://github.com/srabons0/ecommerce_shopping",
        },
      ],
    },
    {
      slug: "epiqura",
      title: "EpiQura",
      status: "live",
      statusLabel: "Live",
      desc: "Food delivery platform with customer and admin dashboards, Firebase auth, Stripe checkout and order tracking.",
      overview:
        "A food delivery platform with separate customer and admin dashboards. Customers search the menu, pay with Stripe and follow their orders. Admins control order status and moderate ratings, with analytics in Recharts. The REST API runs on Express.js and MongoDB.",
      role: "Designed, built and deployed the frontend, the REST API and the database on my own.",
      features: [
        "Admin and User roles, responsive on mobile, tablet and desktop",
        "Firebase Authentication with Google and email/password",
        "Stripe checkout with payment history",
        "Menu search and filtering",
        "Order tracking with status control",
        "Ratings with admin moderation",
        "Recharts analytics for admins",
      ],
      stack: {
        Frontend: [
          "React 19",
          "Vite",
          "Tailwind CSS",
          "TanStack Query",
          "Axios",
          "Leaflet",
          "Framer Motion",
          "Recharts",
        ],
        Backend: [
          "Node.js",
          "Express.js",
          "REST API",
          "Firebase Authentication",
          "Stripe",
        ],
        Database: ["MongoDB"],
        Tools: ["Git", "GitHub", "Netlify"],
      },
      cover: "https://i.ibb.co.com/FLvfdm4s/Screenshot-2026-11-28-181611.png", // TODO: replace with a real screenshot
      links: [
        { label: "Live demo", href: "https://epiqura.netlify.app" },
        {
          label: "Frontend code",
          href: "https://github.com/srabons0/EpiQura_frontend_server",
        },
        {
          label: "Backend code",
          href: "https://github.com/srabons0/EpiQura_backend_server",
        },
      ],
    },
    {
      slug: "expense-tracker",
      title: "Expense Tracker",
      status: "concept",
      statusLabel: NOT_LIVE,
      desc: "Planned app for logging expenses and seeing monthly spending by category.",
      overview:
        "A planned project. It is not built yet, and there is no live version or public repository. The idea is a small app for recording expenses and seeing where the month's money went.",
      role: "Planning the stack and features. Not started building.",
      features: [
        "Add, edit and delete expenses",
        "Monthly totals by category",
        "Validated forms",
        "Tested core logic",
      ],
      stack: {
        Frontend: ["TypeScript", "Next.js"],
        Backend: ["Next.js", "Zod"],
        Database: ["PostgreSQL", "Prisma"],
        Tools: ["Vitest"],
      },
      cover: "/images/projects/expense-tracker.svg",
      links: [],
    },
    {
      slug: "job-application-tracker",
      title: "Job Application Tracker",
      status: "concept",
      statusLabel: NOT_LIVE,
      desc: "Planned kanban board for keeping track of job applications.",
      overview:
        "A planned project. It is not built yet, and there is no live version or public repository. The idea is a board where each application is a card that moves between stages.",
      role: "Planning the stack and features. Not started building.",
      features: [
        "Kanban columns by stage",
        "Drag and drop between columns",
        "Notes on each application",
      ],
      stack: {
        Frontend: ["Next.js", "Drag-and-drop kanban"],
        Backend: ["Next.js"],
        Database: ["MongoDB"],
        Tools: [],
      },
      cover: "/images/projects/job-application-tracker.svg",
      links: [],
    },
    {
      slug: "appointment-booking",
      title: "Appointment Booking System",
      status: "concept",
      statusLabel: NOT_LIVE,
      desc: "Planned booking app with time slots and Stripe payments.",
      overview:
        "A planned project. It is not built yet, and there is no live version or public repository. The idea is a booking flow where a customer picks a service and a time slot, and pays online.",
      role: "Planning the stack and features. Not started building.",
      features: [
        "Choose a service and time slot",
        "Booking confirmation",
        "Payment with Stripe",
        "A view of bookings for the owner",
      ],
      stack: {
        Frontend: ["React"],
        Backend: ["Express.js", "Stripe"],
        Database: ["MongoDB"],
        Tools: [],
      },
      cover: "/images/projects/appointment-booking.svg",
      links: [],
    },
  ] as Project[],
  timeline: [
    {
      title: "Independent Full Stack Developer",
      sub: "Self-directed projects, Bangladesh (remote)",
      date: "", // TODO: the resume gives no dates for this entry
      bullets: [
        "Plan, build and deploy complete applications: responsive interfaces, REST APIs, database design, authentication, admin tools and payments.",
        "Keep projects maintainable with reusable components, environment-based configuration, documentation and a disciplined Git/GitHub workflow.",
        "Use AI coding tools to speed up development, debugging and learning, and fix errors until they are solved properly.",
        "Deploy production builds to Vercel and Netlify.",
      ],
    },
    {
      title: "Higher Secondary Certificate (HSC)",
      sub: "Bangladesh",
      date: "2025",
      bullets: [
        "Completed in 2025.",
        "Languages: Bengali (native), English (professional).",
      ],
    },
  ],
  process: [
    [
      "Discover",
      "I start with the problem, who will use the app and what it has to do, and write down the main flows before touching code.",
    ],
    [
      "Design",
      "I plan the data model, the API and the key screens so the pieces fit together before I write much code.",
    ],
    [
      "Build",
      "I build features end to end: interface, REST API, database, login and payments, in small commits I can review.",
    ],
    [
      "Ship",
      "I test on mobile, tablet and desktop, deploy to Vercel or Netlify, and keep fixing what I find after launch.",
    ],
  ] as [string, string][],
  bring: [
    {
      t: "Ships complete features",
      d: "Both live projects go from database and REST API to a deployed app with payments and admin tools.",
    },
    {
      t: "Secure by default",
      d: "Role-based access, protected routes and Google sign-in via NextAuth.js and Firebase Authentication.",
    },
    {
      t: "Clean, responsive UI",
      d: "Interfaces built to work on mobile, tablet and desktop, with search, filters and dashboards.",
    },
    {
      t: "Learns fast",
      d: "I use AI coding tools to build, debug and pick up new tools quickly, then fix errors until they are solved properly.",
    },
  ],
  looking: [
    "Full stack, frontend or backend roles",
    "Dhaka or remote",
    "Full-time or contract",
  ],
};
