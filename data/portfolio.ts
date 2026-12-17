// ---------------------------------------------------------------------------
//  ALL site content lives in this file.
//  Edit text, links, projects and experience here — no component changes needed.
//
//  Inline link syntax used in `bio`:  {Label|https://url}  → link
//                                     {Label}               → bold (no link)
// ---------------------------------------------------------------------------

// TODO: replace with your real domain once deployed (e.g. https://somto.vercel.app)
export const SITE_URL = "https://portfoilo-eosin-six.vercel.app/";

export const profile = {
  name: "Somto Emmanuel Chinedu",
  shortName: "Somto",
  initials: "SC",
  title: "Backend Engineer (entry-level) | Python, FastAPI, SQL",
  location: "Abuja, Nigeria",
  email: "chinedusomto8@gmail.com",
  github: "https://github.com/SectorInc",
  linkedin: "https://linkedin.com/in/somto-chinedu-5b0042284",
  resumeUrl: "/files/Somto_Chinedu_Resume.pdf",
  photo: "/photo.webp", // TODO: replace /public/photo.webp with your real photo
  photoAlt: "Portrait of Somto Emmanuel Chinedu",
  // Set a Cal.com / Calendly link here to show a "Book a call" button next to "Send a mail".
  bookingUrl: null as string | null,
  bio: [
    "I'm a backend engineer at heart — a Computer Science graduate from Landmark University (2024) who builds with Python, FastAPI and SQL, and I care about services that are reliable, secure and genuinely data-driven. I like the parts of the work that don't show off: input validation, rate limits, clean schemas, and tests that actually cover the edge cases.",
    "My path into backend ran through IT support and document management, where I spent my days on networking, access control, data integrity and root-cause troubleshooting — a systems foundation that still shapes how I think about software. These days I work as a software tester at {Alibaba Max} and build backend projects like {Docshift|https://docshift-ztn8.onrender.com}, a full-stack document conversion service. I'm looking for an entry-level backend role where I can keep building things people can rely on.",
  ],
};

export type ProjectLink = {
  live?: string;
  github?: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  role: string;
  cover: string;
  coverAlt: string;
  stack: string[];
  overview: string[];
  features: string[];
  screenshots: { src: string; alt: string }[];
  links: ProjectLink;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "docshift",
    title: "Docshift",
    tagline: "Document Conversion Web App",
    summary:
      "An all-in-one document toolkit: convert images to PDF, PDF to Word and Word to PDF, compress PDFs and merge up to 20 PDFs in one place.",
    role: "Solo developer — backend API, frontend, automated tests and deployment",
    cover: "/projects/docshift.webp",
    coverAlt: "Floating sheets of paper curling into a scroll — Docshift cover illustration",
    stack: [
      "Python",
      "FastAPI",
      "JavaScript",
      "Docker",
      "Render",
      "pytest",
      "Pillow",
      "pdf2docx",
      "LibreOffice",
      "Ghostscript",
      "pypdf",
    ],
    overview: [
      "Docshift is a full-stack web application with a Python FastAPI backend and a JavaScript frontend that turns a handful of everyday document chores into one reliable toolkit: images to PDF, PDF to Word, Word to PDF, PDF compression, and merging up to 20 PDFs at once.",
      "It was built with real-world constraints in mind — many people converting files at the same time, hostile input, and damaged or password-protected files — so conversion logic is kept separate from the web routes, limits are configurable through environment variables, and the whole app ships as a Docker container deployed on Render.",
    ],
    features: [
      "Full-stack app with a FastAPI backend and JavaScript frontend: images to PDF, PDF to Word, Word to PDF, PDF compression, and merging up to 20 PDFs.",
      "REST API with a separate endpoint per tool, per-request limits (5 files, 20 for merging), size caps, and server-side validation of file type and file signature — not just the extension.",
      'Built for concurrent users: each request runs in isolation, temporary files are deleted afterwards, a shared concurrency limit returns a "server busy" response under load, and a per-IP rate limiter guards against abuse.',
      "Conversion engines (Pillow, pdf2docx, LibreOffice, Ghostscript, pypdf) run as subprocesses with timeouts and a separate LibreOffice profile per job, with clear errors for damaged or password-protected files.",
      "Conversion logic is separated from web routes, and automated pytest API tests cover limits, merging, validation and rate limiting.",
      "Containerized with Docker and deployed on Render, with limits configurable through environment variables.",
    ],
    screenshots: [
      {
        src: "/projects/docshift.webp",
        alt: "Docshift cover illustration — paper sheets transforming into a scroll",
      },
    ],
    links: {
      live: "https://docshift-ztn8.onrender.com/",
      github: "https://github.com/SectorInc/docshift",
    },
    featured: true,
  },
  {
    slug: "handyapp",
    title: "HandyApp",
    tagline: "Service Marketplace Platform",
    summary:
      "A multi-page platform connecting customers with verified handymen — plumbing, painting, cleaning, carpentry, tiling, electrical work and satellite dish installation.",
    role: "Developer — frontend pages, user flow and project documentation",
    cover: "/projects/handyapp.webp",
    coverAlt: "Abstract grid of rounded tiles linked by thin lines — HandyApp cover illustration",
    stack: ["HTML", "CSS", "JavaScript", "Python HTTP server"],
    overview: [
      "HandyApp is a multi-page web platform that connects customers with verified handymen across seven trades — plumbing, painting, cleaning, carpentry, tiling, electrical work and satellite dish installation.",
      "It is organised as six interlinked pages, each with its own stylesheet, guiding a visitor through the full journey: sign up, sign in, choose a service, and book it.",
    ],
    features: [
      "Multi-page platform connecting customers with verified handymen across plumbing, painting, cleaning, carpentry, tiling, electrical work and satellite dish installation.",
      "Six interlinked pages — landing, join, services, sign-in, handyman sign-up and news — each with its own stylesheet and a clean, maintainable project structure.",
      "Complete user journey from sign-up to sign-in to service booking, passing the selected service between pages as a query parameter.",
      'Diagnosed and resolved "405 Method Not Allowed" errors caused by POST requests to static pages by reworking form handling.',
      "19 commits with project documentation covering page structure, local setup and current status.",
      "Planned backend: authentication for sign-up and sign-in, database storage for user accounts and bookings, booking confirmation and improved server-side form validation.",
    ],
    screenshots: [
      {
        src: "/projects/handyapp.webp",
        alt: "HandyApp cover illustration — connected service tiles",
      },
    ],
    links: {
      github: "https://github.com/SectorInc/HandyApp",
    },
    featured: true,
  },
  {
    slug: "contacts-book",
    title: "Contacts Book",
    tagline: "Console Contact Manager",
    summary:
      "A menu-driven Python console application for managing contacts, with JSON persistence, duplicate detection and a clean object-oriented design.",
    role: "Solo developer",
    cover: "/projects/contacts.webp",
    coverAlt: "Stack of blank index cards beside a linen notebook — Contacts Book cover illustration",
    stack: ["Python", "JSON", "OOP"],
    overview: [
      "Contacts Book is a menu-driven console application for managing contacts — add, view, search, update and delete — built around a clean object-oriented design and dependable file persistence.",
      "Contacts are saved to a JSON file after every change and reloaded at startup, so the address book behaves like a small, reliable database.",
    ],
    features: [
      "Menu-driven console app to add, view, search, update and delete contacts.",
      "Object-oriented design separating a Contact model, a ContactBook manager class and the main entry point.",
      "JSON persistence saved after every change and reloaded at startup, with graceful handling of a missing data file.",
      "Duplicate detection on phone number and case-insensitive email, letting the user update the existing record, add anyway, or cancel.",
      "Multiple contacts can share the same name through case-insensitive search and numbered selection.",
      "Confirmation prompt before deletion, with a README documenting features and design concepts.",
    ],
    screenshots: [
      {
        src: "/projects/contacts.webp",
        alt: "Contacts Book cover illustration — index cards and notebook",
      },
    ],
    links: {
      github: "https://github.com/SectorInc/Contact-book",
    },
    featured: true,
  },
  {
    slug: "sharepoint-registry-digitization",
    title: "SharePoint Registry Digitization",
    tagline: "Data Migration",
    summary:
      "Bulk data migration workflows that turned legacy paper logs and handwritten registers into queryable electronic records in SharePoint.",
    role: "DMS support — data migration, metadata tagging and quality assurance",
    cover: "/projects/registry.webp",
    coverAlt: "Archive boxes and ledgers dissolving into scan lines — SharePoint Registry Digitization cover",
    stack: ["SharePoint", "Data migration", "Metadata tagging", "QA checks"],
    overview: [
      "At ETA Zuma Mining & Industries, a large part of the institutional memory lived on paper: handwritten registers and departmental logs. This work turned those paper trails into structured, searchable SharePoint records.",
      "It combined bulk migration workflows, consistent metadata tagging and quality-assurance checks — 77 historical handwritten registers digitized into indexed, queryable datasets that stay accurate against the physical registry manifests.",
    ],
    features: [
      "Structured bulk data migration workflows converting legacy paper logs and handwritten registers into queryable electronic records in SharePoint.",
      "Consistent metadata tagging and quality-assurance checks applied to every migrated record.",
      "77 historical handwritten registers digitized into indexed, searchable records.",
      "Continuous auditing of data entry to keep system records accurate against physical registry manifests.",
      "Standardized naming conventions and categorization across multi-subsidiary records.",
    ],
    screenshots: [
      {
        src: "/projects/registry.webp",
        alt: "SharePoint Registry Digitization cover — archive boxes turning digital",
      },
    ],
    links: {},
    featured: true,
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  type: string;
  location?: string;
  url?: string;
  logo?: string; // optional path under /public; falls back to an initial-letter chip
  current?: boolean;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    company: "Alibaba Max",
    role: "Software Tester",
    period: "Oct 2026 – Present",
    type: "Full-time",
    current: true,
    bullets: [
      "Carry out regression testing across releases to catch defects before they reach users.",
      "Write and execute test cases covering core flows, edge cases and validation rules.",
      "Log, track and re-test defects, working closely with developers to verify fixes.",
      "Handle day-to-day software testing activities across the release cycle.",
    ],
  },
  {
    company: "ETA Zuma Mining & Industries Limited",
    role: "Document Management System (DMS) Support Staff",
    period: "Jan 2026 – Aug 2026",
    type: "Contract",
    location: "Abuja, Nigeria",
    bullets: [
      "Administered records and user permissions in an enterprise SharePoint DMS, enforcing structured access control across multiple client companies.",
      "Built an Excel Document Request & Turnaround Tracker logging 500+ items, using time-delta formulas to compute SLA performance and produce monthly executive reports.",
      "Digitized 77 historical handwritten registers into indexed, searchable records with strict metadata tagging and QA checks.",
      "Provided Tier-2 application and workflow support, performing root-cause analysis on file indexing errors, folder permission inheritance issues and document retrieval bottlenecks.",
      "Restructured physical and digital filing hierarchies to meet records retention and data governance policies.",
    ],
  },
  {
    company: "ETA Zuma Mining & Industries Limited",
    role: "NYSC Corp Member — DMS Unit",
    period: "Mar 2025 – Dec 2025",
    type: "National Service",
    location: "Abuja, Nigeria",
    bullets: [
      "Converted physical departmental logs into structured SharePoint datasets, standardizing naming conventions and categorization across multi-subsidiary records.",
      "Continuously audited data entry, verifying system record accuracy against physical registry manifests.",
      "Shared documents securely through SharePoint repository links to support internal departments.",
    ],
  },
  {
    company: "FCMB Pensions",
    role: "IT Support Intern",
    period: "Mar 2023 – Aug 2023",
    type: "Internship",
    location: "Abuja, Nigeria",
    bullets: [
      "Supported database health monitoring, data integrity verification and daily server health checks covering uptime, disk utilization and event logs.",
      "Managed Active Directory accounts — creating and disabling users, resetting passwords, unlocking accounts and joining workstations to the domain.",
      "Diagnosed LAN disruptions and resolved DHCP/IP configuration conflicts; terminated and tested Ethernet cabling.",
      "Resolved hardware, OS and peripheral faults; recovered data and cloned disks through drive slaving and secondary storage mounting.",
      "Repaired HP LaserJet printers and fixed network shared printers, resolving spooler faults, queue jams and IP connectivity issues.",
      "Maintained structured helpdesk logs recording user queries, root-cause diagnoses and resolution steps.",
    ],
  },
];

export type SkillGroup = {
  group: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    group: "Backend",
    items: [
      "Python",
      "FastAPI",
      "REST API design",
      "Input validation",
      "Rate limiting",
      "Concurrency control",
      "pytest",
      "Docker",
    ],
  },
  {
    group: "Databases",
    items: [
      "Microsoft SQL Server",
      "Relational schema design",
      "SQL querying",
      "Data migration",
      "Data integrity auditing",
    ],
  },
  {
    group: "Web",
    items: ["HTML", "CSS", "JavaScript", "Responsive layout", "Form handling"],
  },
  {
    group: "Systems & Networking",
    items: [
      "TCP/IP",
      "DNS",
      "DHCP",
      "Active Directory",
      "Server monitoring",
      "Windows troubleshooting",
    ],
  },
  {
    group: "Security & Access",
    items: ["User access control", "Permission management (SharePoint, Active Directory)"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub", "Excel", "Microsoft 365", "SharePoint"],
  },
];

export type EducationItem = {
  credential: string;
  institution: string;
  detail: string;
};

export const education: EducationItem[] = [
  {
    credential: "B.Sc. Computer Science",
    institution: "Landmark University, Kwara State",
    detail: "2021 – 2024",
  },
  {
    credential: "Google IT Support Professional Certificate",
    institution: "Coursera / Google",
    detail: "Sept 2026",
  },
  {
    credential: "Fundamentals of Project Management",
    institution: "Philanthropy University / Berkeley Haas",
    detail: "June 2025",
  },
];
