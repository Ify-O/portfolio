// ============================================================
// All the words about you live here, so they are easy to edit.
// Only facts from your CV, certificates and projects are used.
// Dates are shown as written here.
// ============================================================

import mastersDiploma from "../assets/masters-eu-business-school.jpg";
import ucamDiploma from "../assets/ucam-certification.jpg";
import webDevCertificate from "../assets/WebDev_Ifeoma_Completion.png";

import awsProjectImage from "../assets/aws-three-tier.png";
import investIqImage from "../assets/investiq-site.jpg";
import chatAppImage from "../assets/chat-app.png";
import kiakiaLogo from "../assets/kiakia-logo.svg";
import trinillianLogo from "../assets/trinillian-logo.svg";
import wholesaleImage from "../assets/wholesale-site.jpg";

// ---------- Hero ----------

export const HEADLINE_LEAD = "I turn business problems into";

export const HEADLINE_PHRASES = [
  "AI agents that do real work.",
  "client relationships that grow revenue.",
  "workflows that run themselves.",
  "sales pipelines that connect.",
  "data you can act on.",
  "solutions that launch fast and scale.",
];

export const HEADLINE_SCREEN_READER_TEXT =
  "I turn business problems into AI agents that do real work, client relationships that grow revenue, workflows that run themselves, sales pipelines that connect, data you can act on, and solutions that launch fast and scale.";

export const ROLES = ["Strategic Growth", "AI & Automation", "Web & Cloud"];

export const PROOF_POINTS = [
  { value: "8+ yrs", label: "Sales, business development and client relationships" },
  { value: "Today", label: "High-value account strategist, Google Ads: scaling accounts, revenue growth and campaign optimisation" },
  { value: "Tech & AI", label: "AWS certified, trained in software development and AI" },
  { value: "Master's", label: "in Business Management, Magna Cum Laude" },
];

// ---------- About ----------

export const BIO =
  "I have always found myself where business and technology intersect, and more recently AI. What drives me is creating solutions that help people. Today I manage relationships and growth strategy for high-value clients across the UK and Ireland markets. Before that, I founded and scaled a B2B wholesale business to eight-figure (₦) annual revenue. I also build AI agents, software and cloud solutions, so I can take an idea from strategy to a working solution.";

export const MISSION =
  "Help people and teams get time back for the work that matters: using AI to make sales teams and customer relationships more productive, so companies save time and win customers. Always ethically and responsibly, with people's data protected, decisions explainable and a human in the loop where it matters.";

export const TOP_SKILLS = [
  "Strategic account management",
  "Consultative sales",
  "Client relationships",
  "Revenue growth & upselling",
  "AI agents & automation",
  "Claude AI",
  "Gemini",
  "CRM & integrations",
  "Data analysis",
  "Software development",
  "Web development",
  "AWS cloud",
  "Responsible AI & data privacy",
  "Business development",
  "Negotiation",
  "Paid media",
];

export const SOFT_SKILLS = [
  "Active listening",
  "Empathy",
  "Building trust",
  "Clear communication",
  "Problem solving",
  "Adaptability",
  "Curiosity",
  "Integrity",
];

export const EXPERTISE = [
  {
    icon: "growth",
    title: "Account Strategy & Client Relationships",
    core: true,
    text: "8+ years in sales, business development and account management: consultative conversations, long-term client relationships and strategies that grow revenue, including founding and scaling my own B2B business.",
  },
  {
    icon: "sparkles",
    title: "AI Agents & Automation",
    text: "I design and build AI agents and automations that take repetitive work off a team's plate, and use AI every day to analyse, plan and move faster. Kiakia, my customer inbox, lets an assistant draft replies for a person to approve.",
  },
  {
    icon: "chart",
    title: "Data & Insight",
    text: "Account and customer data analysed to understand what is working, then turned into a clear strategy and next steps.",
  },
  {
    icon: "plug",
    title: "CRM & Integrations",
    text: "CRMs, forms and business tools connected, so customer information reaches the people who need it.",
  },
  {
    icon: "web",
    title: "Landing Pages & Web Apps",
    text: "Fast, secure and accessible sites and apps in React, Node.js, Express and Python, with AI speeding up the build.",
  },
  {
    icon: "cloud",
    title: "Cloud & Deployment",
    text: "AWS certified. Deploying on AWS, Vercel, Supabase and Docker, built to scale from day one.",
  },
  {
    icon: "shield",
    title: "Responsible AI",
    text: "Privacy by design, encrypted customer data, clear consent and human review for the decisions that matter.",
  },
];

export const EXPERIENCE = [
  {
    role: "High-Value Account Manager, Google Ads",
    company: "TP · UK & Ireland",
    period: "Oct 2026 to present",
    points: [
      "Manage consultative, long-term relationships with high-value clients across the UK and Ireland, starting from their goals for each quarter.",
      "Analyse account data to find growth opportunities and pitch strategic solutions that drive revenue.",
      "Use AI daily to speed up research, analysis and reporting.",
    ],
  },
  {
    role: "Sales & Digital Customer Engagement Specialist",
    company: "The Props & Interiors Brand · Freelance, remote",
    period: "Mar 2025 to Jun 2026",
    points: [
      "Qualified and nurtured inbound leads, moving more of them through the pipeline to a sale.",
      "Planned and ran paid social campaigns on Meta and TikTok to bring in new leads.",
      "Used AI and digital tools to make engagement and communication workflows faster and more effective.",
    ],
  },
  {
    role: "Founder & Operations Lead",
    company: "Rubya4dables Enterprise · Nigeria",
    period: "Apr 2017 to Aug 2022",
    points: [
      "Founded and scaled a B2B wholesale business to eight-figure (₦) annual revenue.",
      "Served an estimated 300 to 500+ B2B customers, with 80+ returning clients within two years, many reordering every 2 to 3 weeks.",
      "Launched a complementary business line that grew sales by 15% and the client base by 20%.",
      "Built digital acquisition channels from zero to a combined audience of 5,000+ across Instagram, Telegram, WhatsApp and TikTok.",
      "Sold across Africa, Europe, the UK and the US, and managed 10+ international supplier partnerships and a team of eight.",
    ],
  },
  {
    role: "Brand Activation Executive",
    company: "Guinness Nigeria · Contract",
    period: "Sep 2016 to Dec 2016",
    points: [
      "Ran on-site brand activations and trade promotions with hospitality venues, meeting targets and growing product visibility.",
    ],
  },
  {
    role: "Intern, Broadcasting",
    company: "City 105.1 FM · Lagos",
    period: "Mar 2015 to Sep 2015",
    points: [
      "Content creation, audio editing, presentation and day-to-day broadcasting operations.",
    ],
  },
  {
    role: "Sales and Customer Service Associate",
    company: "Numark Pharmaceutical · Lagos",
    period: "Oct 2009 to Jan 2012",
    points: [
      "Led the move from manual stock management to a digital inventory and CRM system.",
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: "Agentic Engineering Course",
    badge: "ai",
    issuer: "AI agents and agentic workflows",
    year: "Completed",
  },
  {
    title: "Google Ads Search Certification",
    badge: "google",
    issuer: "Google",
    year: "2026",
    link: "https://skillshop.credential.net/e2ced142-1eaf-42f0-886d-f4cb11dfadb3",
  },
  {
    title: "Foundations of AI-Powered Search Ads for Strategists",
    badge: "google",
    issuer: "Google",
    year: "2026",
    link: "https://skillshop.credential.net/0b3835bf-5a77-4a7b-8a7c-90187a12b8dd",
  },
  {
    title: "Create and Convert Demand with Demand Gen",
    badge: "google",
    issuer: "Google",
    year: "2026",
    link: "https://skillshop.credential.net/90441db1-b6ba-4697-a97a-ac354d2e2723",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    badge: "aws",
    issuer: "Amazon Web Services",
    year: "2025",
    link: "https://www.credly.com/badges/62fc133e-f29f-4f61-bf04-feb147869f3e/public_url",
  },
  {
    title: "AWS re/Start Graduate",
    badge: "aws",
    issuer: "Amazon Web Services",
    year: "2025",
    link: "https://www.credly.com/badges/74611a27-e9e2-4586-95fe-6d1c8b051c19/public_url",
  },
  {
    title: "AWS re/Start Cloud Computing Bootcamp",
    badge: "migracode",
    issuer: "MigraCode Barcelona",
    year: "2024 to 2025",
  },
  {
    title: "Introduction to Python",
    badge: "datacamp",
    issuer: "DataCamp",
    year: "2026",
    link: "https://www.datacamp.com/completed/statement-of-accomplishment/course/98e86910517914877aba3815483a2515559e15ce",
  },
  {
    title: "Google Workspace: Sheets, Parts 1 to 3",
    badge: "google",
    issuer: "Google",
    year: "2025",
    link: "https://edu.exceedlms.com/student/award/bd9gXVChNKbUWRDR3Zp6id5f",
  },
  {
    title: "Forward Program: Digital Transformation, Leadership, Problem Solving",
    badge: "mckinsey",
    issuer: "McKinsey & Company",
    year: "Completed",
    link: "https://www.credly.com/badges/e5e5bdec-2d63-4d49-86aa-668536eacc94/linked_in_profile",
  },
  {
    title: "AI Augmented Professional Development Skills (AICE)",
    badge: "alx",
    issuer: "ALX Africa",
    year: "Completed",
  },
];

export const EDUCATION = [
  {
    title: "Master's in Business Management",
    school: "EU Business School, Barcelona (with UCAM degree)",
    period: "Sep 2022 to Jul 2025",
    note: "Magna Cum Laude",
    images: [mastersDiploma, ucamDiploma],
  },
  {
    title: "Software & Web Development",
    school: "MigraCode Barcelona",
    period: "Nov 2025 to Jul 2026",
    note: "600+ hours: HTML/CSS, JavaScript, React, Node, SQL, Python, Agile teamwork",
    images: [webDevCertificate],
  },
  {
    title: "AWS re/Start, Cloud Computing",
    school: "MigraCode Barcelona with Amazon Web Services",
    period: "Oct 2024 to Apr 2025",
    note: "EC2, S3, IAM, CloudFormation, networking and security",
  },
  {
    title: "BA (Hons) Theatre Arts",
    school: "University of Ibadan, Nigeria",
    period: "2012 to 2016",
    note: "Second Class Upper",
  },
  {
    title: "Higher National Diploma, Mass Communication",
    school: "University of Ibadan, Nigeria",
    period: "2011",
  },
];

// ---------- Projects ----------
// Each project: problem, what I did, result. Add "live" for a "Try it" link.

export const PROJECTS = [
  {
    title: "Kiakia",
    category: "AI agent · Product",
    cover: "kiakia",
    logo: kiakiaLogo,
    featured: true,
    problem:
      "Small businesses that sell through chat lose customers when replies are slow and messages are scattered across apps.",
    action:
      "Built one inbox for every channel with a Python, FastAPI and PostgreSQL back end and a React and TypeScript front end, run with Docker. It ranks who is waiting longest, turns voice notes into text and sends payment links. Through the Anthropic API and MCP, Claude can draft replies that the owner approves before anything is sent. I led it from idea to working product: the design, the architecture and the testing, with every change reviewed and covered by automated tests.",
    result:
      "A working product with a demo mode across six platforms, customer privacy controls, and export of opted-in customers to Google Ads.",
    tags: ["AI agent", "Claude", "MCP", "Python", "FastAPI", "PostgreSQL", "React"],
    live: "https://ify-o.github.io/kiakia-demo/",
    code: "https://github.com/Ify-O/kiakia-demo",
  },
  {
    title: "Trinillian Digital website",
    category: "Client website · Security",
    cover: "trinillian",
    logo: trinillianLogo,
    featured: true,
    problem:
      "Trinillian Digital, a digital agency, needed a website that takes bookings and enquiries without putting its clients' data at risk.",
    action:
      "Built the company's site with Node.js and Express, plain HTML, CSS and JavaScript: every form field encrypted with AES-256-GCM, a two-factor admin area, email-confirmed bookings, CSRF protection, a strict content security policy and accessibility checked throughout. I planned the security approach and led the build, using Claude for faster code review, and every protection is verified by automated tests.",
    result:
      "Every finding from an independent security review fixed and covered by automated tests. Launching soon.",
    tags: ["Node.js", "Express", "AES-256-GCM", "2FA", "CSP", "Accessibility"],
  },
  {
    title: "Wholesale Accessories Hub",
    category: "Business website · Security",
    image: wholesaleImage,
    cover: "scroll",
    featured: true,
    problem:
      "A wholesale jewelry brand needed an easy way for retailers to discover its range and get in touch with the business.",
    action:
      "Built and keep improving a responsive multi-page catalogue site in HTML, CSS and JavaScript: a premium redesign, a WhatsApp enquiry button on every product, a spam-protected contact form that checks phone numbers, and a strict content security policy with security headers.",
    result: "Live on Netlify, with enquiries routed straight to the business.",
    tags: ["HTML", "CSS", "JavaScript", "Netlify", "CSP", "WhatsApp"],
    live: "https://wholesaleaccessorieshub.netlify.app/",
    code: "https://github.com/Ify-O/Wholesale-Accessories-Hub-Website",
  },
  {
    title: "AWS Three-Tier Architecture",
    category: "Cloud · In progress",
    image: awsProjectImage,
    problem:
      "Websites need hosting that is secure, fast worldwide and ready to grow.",
    action:
      "Designed a three-tier AWS architecture and built the first tier: Amazon S3 behind CloudFront, locked down with Origin Access Control and IAM.",
    result:
      "Presentation tier live and documented; application and data tiers next.",
    tags: ["AWS", "S3", "CloudFront", "IAM", "VPC"],
    docs: "https://nextwork.ai/amused_purple_shy_whio/docs/aws-networks-cloudfront",
  },
  {
    title: "Investment IQ",
    category: "Product · Team MVP",
    image: investIqImage,
    cover: "scroll",
    problem:
      "Beginner investors struggle to know which values-aligned portfolio options suit them.",
    action:
      "Contributed product design and built the front end of a guided questionnaire in React.",
    result: "A working MVP, live and open to try.",
    tags: ["React", "JavaScript", "CSS", "Git"],
    live: "https://investiq-migracode.netlify.app/",
    code: "https://github.com/jannahpitogo/investIQ",
  },
  {
    title: "Real-Time Chat App",
    category: "Full-stack",
    image: chatAppImage,
    cover: "scroll",
    problem:
      "Live chat without WebSockets has to keep messages, edits and reactions in sync and handle errors cleanly.",
    action:
      "Built a Node and Express REST API with polling, validation, CORS and environment config, with a separate front end.",
    result: "Deployed on Netlify and Render, live and open to try.",
    tags: ["Node.js", "Express", "REST API", "Render"],
    live: "https://mc-chatapp.netlify.app/",
    code: "https://github.com/Ify-O/Chat-App",
  },
];
