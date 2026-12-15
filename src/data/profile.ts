// Single source of truth for portfolio content.
// Everything here is taken from Haitham's two CVs, his certificates, or his own brief.

export const profile = {
  name: "Haitham Alawneh",
  roles: ["Software Engineer", "Odoo Developer"],
  location: "Jenin, Palestine",
  email: "haithamalawneh13@gmail.com",
  linkedin: "https://www.linkedin.com/in/haitham-alawneh",
  github: "https://github.com/Haitham-Nageh",
  tagline:
    "A software engineer focused on building practical software solutions, modern web applications, and enterprise ERP systems.",
  cvs: [
    {
      label: "Software Engineer CV",
      note: "Backend & full-stack focus",
      href: "/Haitham-Alawneh-Software-Engineer-CV.pdf",
    },
    {
      label: "Odoo Developer CV",
      note: "ERP development & implementation",
      href: "/Haitham-Alawneh-Odoo-Developer-CV.pdf",
    },
  ],
};

export type Track = "se" | "odoo";

// The hero switch: two directions, one engineer.
export const tracks: Record<
  Track,
  { label: string; line: string; stack: string[]; proof: string; proofKey: string }
> = {
  se: {
    label: "Software Engineer",
    line: "Backend services, REST APIs and full-stack web applications.",
    stack: ["TypeScript", "Node.js", "Express", "PostgreSQL", "RabbitMQ", "Docker", "React"],
    proofKey: "now",
    proof: "Software Engineer Intern at Acora UAE, building an enterprise insurance platform.",
  },
  odoo: {
    label: "Odoo Developer",
    line: "Custom Odoo modules, business workflows and ERP implementation.",
    stack: ["Python", "XML", "ORM", "QWeb", "OWL", "PostgreSQL", "n8n"],
    proofKey: "recent",
    proof: "Odoo ERP Developer at Edara Technology, after 10+ modules at ProMax Serve.",
  },
};

export const about = {
  intro:
    "I'm a Computer Systems Engineering graduate from Jenin, Palestine. I like turning real requirements into working software, whether that is a backend API, a full-stack application or a custom ERP module.",
  detail:
    "Today I'm an intern on the engineering team of an enterprise insurance platform at Acora UAE. Before that I spent a year building Odoo solutions for client implementations in HR, payroll and property management. I learn fast, debug methodically and care about code the next person can read.",
  path: [
    { when: "2021", what: "Starts B.Sc. in Computer Systems Engineering at Arab American University" },
    { when: "2024–25", what: "Vice Team Leader, Ana Jawwal: 1st place among 8 universities" },
    { when: "2025", what: "Odoo ERP Trainee at ProMax Serve: 10+ modules, 8 months of training" },
    {
      when: "2026",
      what: "Foothill backend training, Odoo at Edara Technology, B.Sc. completed",
    },
    { when: "Now", what: "Software Engineer Intern at Acora UAE", current: true },
  ],
};

export const skillGroups: { title: string; hint: string; track: Track | "both"; items: string[] }[] = [
  { title: "Languages", hint: "What I write code in", track: "both", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
  {
    title: "Backend",
    hint: "Services, APIs and messaging",
    track: "se",
    items: ["Node.js", "Express.js", "REST APIs", "Webhooks", "API Integration", "RabbitMQ"],
  },
  { title: "Frontend", hint: "Interfaces on the web", track: "se", items: ["React", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Databases", hint: "Where the data lives", track: "both", items: ["PostgreSQL"] },
  {
    title: "ERP & Odoo",
    hint: "Business software on Odoo",
    track: "odoo",
    items: ["Custom Modules", "ORM", "Models & Views", "XML", "QWeb", "OWL", "Workflow Automation"],
  },
  {
    title: "Tools",
    hint: "Delivery and collaboration",
    track: "se",
    items: ["Git", "GitHub Actions", "Docker", "Postman", "Jira", "n8n"],
  },
  {
    title: "Engineering practice",
    hint: "How I work",
    track: "both",
    items: ["Requirements Analysis", "Debugging", "Testing", "Agile", "SDLC"],
  },
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  track: Track | "other";
  current?: boolean;
  points: string[];
  tech?: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineer Intern",
    org: "Acora UAE",
    period: "Current internship",
    track: "se",
    current: true,
    points: [
      "Contributing to the engineering of an enterprise insurance platform for Acora, an insurance company operating in the UAE.",
      "Focused on backend development and enterprise software engineering within a professional, collaborative team.",
    ],
  },
  {
    role: "Odoo ERP Developer / Implementation",
    org: "Edara Technology",
    period: "Jun 2026 – Dec 2026",
    track: "odoo",
    points: [
      "Developed and customized Odoo ERP modules, implementing business logic and automated workflows.",
      "Contributed to a custom Property Management solution covering properties, units, leases, tenants, and financial workflows.",
      "Analyzed business requirements, then configured, tested, and debugged modules to improve reliability.",
    ],
    tech: ["Python", "XML", "JavaScript", "PostgreSQL"],
  },
  {
    role: "Backend Engineering Trainee (1st phase)",
    org: "Foothill",
    period: "2026",
    track: "se",
    points: [
      "Built backend services and REST APIs with TypeScript and Express, backed by relational schemas designed in PostgreSQL.",
      "Implemented asynchronous workflows with RabbitMQ and applied Docker and GitHub Actions in CI/CD workflows.",
    ],
    tech: ["TypeScript", "Express.js", "PostgreSQL", "RabbitMQ", "Docker"],
  },
  {
    role: "Odoo ERP Trainee",
    org: "ProMax Serve (Qatar)",
    period: "2025 – 2026",
    track: "odoo",
    points: [
      "Developed and customized 10+ Odoo modules for client implementations, including HR, Attendance, Overtime, and Payroll workflows.",
      "Completed 8 months of practical Odoo and Python training in an Agile team using Jira.",
    ],
    tech: ["Python", "XML", "PostgreSQL"],
  },
  {
    role: "Vice Team Leader (Volunteer)",
    org: "Ana Jawwal Training Program",
    period: "2024 – 2025",
    track: "other",
    points: [
      "Led a team to 1st place among 8 universities nationally.",
      "Managed field operations, customer interaction, and promotional activities.",
    ],
  },
];

export type Project = {
  name: string;
  kind: string;
  summary: string;
  points: string[];
  tech: string[];
  art: "pipeline" | "routes" | "gesture" | "chain";
  track: Track;
  github?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    name: "Webhook Pipeline",
    kind: "Full-stack",
    summary:
      "A webhook-driven system for asynchronous job processing, inspired by automation platforms such as Zapier.",
    points: [
      "Retry logic and delivery tracking for each job.",
      "Architecture designed around reliable data flow and task delivery.",
      "REST APIs built with TypeScript and Express on PostgreSQL.",
    ],
    tech: ["TypeScript", "Express.js", "PostgreSQL", "REST APIs"],
    art: "pipeline",
    track: "se",
    github: "https://github.com/Haitham-Nageh/webhook-pipeline",
  },
  {
    name: "Odoo Property Management",
    kind: "Odoo ERP · Edara",
    summary:
      "A custom Odoo solution I contributed to, covering property, unit, lease, tenant, and financial workflows.",
    points: [
      "Business logic and automated workflows around leases.",
      "Requirements analysed and translated into Odoo modules.",
    ],
    tech: ["Python", "XML", "JavaScript", "PostgreSQL"],
    art: "chain",
    track: "odoo",
    note: "Client work, so the source isn't public.",
  },
  {
    name: "Backend Systems & DevOps",
    kind: "Foothill training",
    summary: "Projects from the first phase of the Foothill backend training program.",
    points: [
      "5+ REST API routes in TypeScript and Express.",
      "Relational SQL schemas and complex queries.",
      "Asynchronous workflows and message queues with RabbitMQ.",
    ],
    tech: ["TypeScript", "Express.js", "SQL", "RabbitMQ"],
    art: "routes",
    track: "se",
    github: "https://github.com/Haitham-Nageh/BuildABlogAggregatorTS",
  },
  {
    name: "Hope Glasses",
    kind: "AI graduation project",
    summary: "An AI-powered wearable that translates Arabic sign language gestures into speech.",
    points: [
      "Recognizes 100+ Arabic sign gestures using computer vision and deep learning.",
      "Inference pipeline optimized for real-time processing under 1 second on edge hardware.",
    ],
    tech: ["Python", "Computer Vision", "Deep Learning"],
    art: "gesture",
    track: "se",
    github: "https://github.com/Haitham-Nageh/Arabic-Sign-Language-Recognition",
  },
];

export const odoo = {
  intro:
    "ERP development is one of my two main directions. Over the last year I have built, customized, and debugged Odoo modules for client implementations at ProMax Serve and Edara Technology.",
  areas: [
    {
      title: "Module development",
      text: "Custom Odoo modules built with Python models, fields, and the ORM, with XML views and QWeb templates.",
      chips: ["Custom modules", "ORM", "Models", "Views", "XML"],
    },
    {
      title: "Business workflows",
      text: "HR, Attendance, Overtime, and Payroll workflows implemented from client requirements, plus property and lease processes.",
      chips: ["HR", "Attendance", "Overtime", "Payroll", "Property & leases"],
    },
    {
      title: "Implementation",
      text: "Requirements analysis, configuration, testing, and debugging so modules behave reliably in real use.",
      chips: ["Requirements analysis", "Configuration", "Testing", "Debugging"],
    },
    {
      title: "Front end & data",
      text: "Working knowledge of OWL and JavaScript on the client side, with PostgreSQL underneath.",
      chips: ["QWeb", "OWL", "JavaScript", "PostgreSQL"],
    },
  ],
  highlights: [
    { n: 10, suffix: "+", label: "Odoo modules customized at ProMax Serve" },
    { n: 8, suffix: " months", label: "Odoo & Python training in an Agile team" },
    { n: 2, suffix: "", label: "Organizations: ProMax Serve and Edara Technology" },
  ],
};

export const education = {
  school: "Arab American University",
  degree: "B.Sc. in Computer Systems Engineering",
  place: "Jenin, Palestine",
  period: "2021 – 2026",
};

export type CertGroup = "odoo" | "backend" | "data" | "web";

export const certGroups: { id: CertGroup | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "odoo", label: "Odoo & automation" },
  { id: "backend", label: "Backend & DevOps" },
  { id: "data", label: "Data & AI" },
  { id: "web", label: "Web & community" },
];

export type Cert = {
  title: string;
  issuer: string;
  date: string;
  group: CertGroup;
  image: string;
  detail?: string;
};

export const certs: Cert[] = [
  { title: "Odoo Technical Training Program", issuer: "ProMax", date: "Aug 2025 – Feb 2026", group: "odoo", image: "promax-odoo" },
  { title: "Odoo Workshop and Hackathon", issuer: "Gaza Sky Geeks", date: "Aug 2026", group: "odoo", image: "gsg-odoo-hackathon" },
  { title: "Odoo Technical Workshop", issuer: "Workshop completion", date: "Jul 2026", group: "odoo", image: "odoo-technical-workshop" },
  { title: "n8n Training", issuer: "Gaza Sky Geeks", date: "Jun 2026", group: "odoo", image: "gsg-n8n" },
  { title: "Backend Training Program", issuer: "Foothill Technology Solutions", date: "Feb – Mar 2026", group: "backend", image: "foothill-backend" },
  {
    title: "Backend & DevOps course track",
    issuer: "Boot.dev",
    date: "Feb – Mar 2026",
    group: "backend",
    image: "bootdev-http-servers",
    detail:
      "11 certificates: TypeScript, HTTP Servers and Clients in TypeScript, SQL, Git (x2), Docker, Kubernetes, CI/CD with GitHub Actions, Pub/Sub with RabbitMQ, and Web Scraping in TypeScript.",
  },
  {
    title: "Machine Learning Engineer",
    issuer: "DataCamp",
    date: "Jan 2026",
    group: "data",
    image: "datacamp-ml-engineer",
    detail:
      "Also completed: Associate Data Analyst in SQL, Python Data Associate, AI Fundamentals, Python Data Fundamentals, GitHub Foundations, MLOps Concepts, AWS Concepts, NoSQL Concepts, and more.",
  },
  { title: "AWS AI Practitioner Challenge", issuer: "Udacity", date: "Apr 2026", group: "data", image: "udacity-aws-ai" },
  { title: "Front End Web Developer Nanodegree", issuer: "Udacity", date: "Mar 2025", group: "web", image: "udacity-frontend" },
  { title: "Ana Jawwal Training Program", issuer: "Jawwal", date: "2024 – 2025", group: "web", image: "ana-jawwal" },
];
