// ============================================================
// All the words about you live here, so they are easy to edit.
// Only facts from your CV, certificates and projects are used.
// Dates are shown as written here.
// ============================================================

import mastersDiploma from "../assets/masters-eu-business-school.jpg";
import ucamDiploma from "../assets/ucam-certification.jpg";
import webDevCertificate from "../assets/WebDev_Ifeoma_Completion.png";
import awsRestartCertificate from "../assets/migracode-aws-cloud-computing.png";
import awsGraduateBadge from "../assets/aws-cloud-graduate.png";
import awsPractitionerBadge from "../assets/aws-cloud-practitioner.png";
import mckinseyBadge from "../assets/mckinsey-forward-program.png";

import awsProjectImage from "../assets/aws-three-tier.png";
import investIqImage from "../assets/InvestIQ.jpg";
import chatAppImage from "../assets/chat-app.png";

// ---------- Hero ----------

export const HEADLINE_LEAD = "I help teams turn ideas into";

export const HEADLINE_PHRASES = [
  "AI agents that do real work.",
  "automated workflows.",
  "paid media with clean tracking.",
  "connected CRMs and tools.",
  "landing pages built for campaigns.",
  "products that scale in the cloud.",
];

export const HEADLINE_SCREEN_READER_TEXT =
  "I help teams turn ideas into AI agents that do real work, automated workflows, paid media with clean tracking, connected CRMs and tools, landing pages built for campaigns, and products that scale in the cloud.";

export const ROLES = ["AI & Automation", "Paid Media", "Web & Cloud"];

export const PROOF_POINTS = [
  { value: "6 yrs", label: "Building and leading a B2B business" },
  { value: "AWS", label: "Certified Cloud Practitioner" },
  { value: "Master's", label: "in Management, Magna Cum Laude" },
  { value: "600 h", label: "Full-stack web development training" },
];

// ---------- About ----------

export const BIO =
  "I'm a paid media and AI professional with a founder's background. I built and ran a B2B wholesale business for six years, earned a Master's in Management, and trained in full-stack development and AWS cloud.";

export const MISSION =
  "Put AI to work where it saves a team time and wins them customers: in their campaigns, their CRM and their website.";

export const TOP_SKILLS = [
  "AI automation",
  "Claude & Gemini",
  "Google Ads",
  "Account management",
  "CRM & pipeline management",
  "Lead generation",
  "Business development",
  "Client relationships",
  "Negotiation",
  "Web development",
  "AWS cloud",
  "Data analysis",
];

export const EXPERTISE = [
  {
    icon: "sparkles",
    title: "AI & Automation",
    core: true,
    text: "Agents and automations built with Claude and Gemini that take repetitive work off a team's plate.",
  },
  {
    icon: "chart",
    title: "Paid Media",
    text: "Google Ads campaigns and client accounts, with AI speeding up research, copy and reporting.",
  },
  {
    icon: "plug",
    title: "CRM & Integrations",
    text: "Sales pipelines connected to forms, inboxes and ad platforms, so leads flow without manual copying.",
  },
  {
    icon: "web",
    title: "Landing Pages & Web",
    text: "Fast, accessible websites and landing pages, built with AI assistance in React and Node.",
  },
  {
    icon: "cloud",
    title: "Cloud & Hosting",
    text: "Deploying and running projects on AWS, Vercel, Supabase and Docker.",
  },
  {
    icon: "growth",
    title: "Business & Client Growth",
    text: "Six years founding and running a business: sales, negotiation, suppliers and account management.",
  },
];

export const EXPERIENCE = [
  {
    role: "Founder",
    company: "Trinillian Digital",
    period: "Present",
    points: [
      "Agency offering paid media (Google, Meta, TikTok, LinkedIn ads), AI and CRM integration, chatbots and websites.",
      "Built the agency website with AI assistance: encrypted forms, two-factor admin and accessibility built in.",
    ],
  },
  {
    role: "Freelance Social Media & Customer Support Specialist",
    company: "The Props and Interior Brand, Lagos",
    period: "2025 to 2026",
    points: [
      "Managed customer enquiries and orders across email and social media.",
      "Supported lead generation, with 5% of generated leads converting into returning clients.",
      "Contributed to sales and marketing strategies that increased e-commerce conversion rates by 10%.",
    ],
  },
  {
    role: "Founder & Business Development Lead",
    company: "Rubya4dables Enterprise, Lagos",
    period: "2017 to 2022",
    points: [
      "Founded and grew a B2B wholesale business, managing the full sales cycle from lead generation to retention.",
      "Built 80+ returning customers within two years, many reordering every 2 to 3 weeks.",
      "Created a complementary business that increased sales by 15% and grew the client base by 20%.",
      "Managed up to 15 suppliers and supported a team of 6.",
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2025",
    image: awsPractitionerBadge,
    link: "https://www.credly.com/badges/62fc133e-f29f-4f61-bf04-feb147869f3e/public_url",
  },
  {
    title: "AWS re/Start Graduate",
    issuer: "Amazon Web Services",
    year: "2025",
    image: awsGraduateBadge,
    link: "https://www.credly.com/badges/74611a27-e9e2-4586-95fe-6d1c8b051c19/public_url",
  },
  {
    title: "AWS re/Start Cloud Computing Bootcamp",
    issuer: "MigraCode Barcelona",
    year: "2024 to 2025",
    image: awsRestartCertificate,
  },
  {
    title: "Forward Program: Digital Transformation, Leadership, Problem Solving",
    issuer: "McKinsey & Company",
    year: "Completed",
    image: mckinseyBadge,
    link: "https://www.credly.com/badges/e5e5bdec-2d63-4d49-86aa-668536eacc94/linked_in_profile",
  },
  {
    title: "AI Augmented Professional Development Skills (AICE)",
    issuer: "ALX Africa",
    year: "Completed",
  },
  {
    title: "Virtual Assistant & Project Management",
    issuer: "ALX Africa",
    year: "Completed",
  },
  {
    title: "Google Sheets: Data Analysis, Dashboards & Reporting",
    issuer: "Google Sheets certifications",
    year: "Completed",
  },
];

export const EDUCATION = [
  {
    title: "Master in Management",
    school: "EU Business School, Barcelona (with UCAM degree)",
    period: "2022 to 2025",
    note: "Magna Cum Laude",
    images: [mastersDiploma, ucamDiploma],
  },
  {
    title: "Web & Software Development",
    school: "MigraCode Barcelona",
    period: "2025 to 2026",
    note: "600 hours: HTML/CSS, JavaScript, React, Node, databases",
    images: [webDevCertificate],
  },
  {
    title: "BA Theatre Arts (Communication)",
    school: "University of Ibadan, Nigeria",
    period: "2012 to 2016",
    note: "Second Class Upper",
  },
  {
    title: "Diploma in Mass Communication",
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
    cover: "inbox",
    featured: true,
    problem:
      "Small businesses that sell through chat lose customers when replies are slow and messages are scattered across apps.",
    action:
      "Designed and built, with Claude, one inbox for every channel. It ranks who is waiting longest, turns voice notes into text, sends payment links, and connects to Claude so an assistant can draft replies for the owner to approve.",
    result:
      "A working product with a demo mode across six platforms, customer privacy controls, and export of opted-in customers to Google Ads.",
    tags: ["AI agent", "Claude", "Python", "React", "CRM"],
    code: "https://github.com/Ify-O/kiakia",
  },
  {
    title: "Trinillian Digital website",
    category: "Business website · Security",
    cover: "shield",
    featured: true,
    problem:
      "A digital agency needed a site that takes bookings and enquiries without putting client data at risk.",
    action:
      "Built it with AI assistance in Node and Express: every form field encrypted, a two-factor admin area, email-confirmed bookings, and accessibility checked throughout.",
    result:
      "Every finding from an independent security review fixed and covered by automated tests. Launching soon.",
    tags: ["Node.js", "Express", "Encryption", "2FA", "Accessibility"],
  },
  {
    title: "Wholesale Accessories Hub",
    category: "Business website",
    cover: "store",
    featured: true,
    problem:
      "Retailers needed an easy way to discover a wholesale range and get in touch.",
    action:
      "Built a responsive multi-page site with contact automation, WhatsApp integration and form handling.",
    result: "Live on Netlify, with enquiries routed straight to the business.",
    tags: ["HTML", "CSS", "JavaScript", "Netlify", "WhatsApp"],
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
