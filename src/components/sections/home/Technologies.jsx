import {
  FaAws,
  FaCss3Alt,
  FaGoogle,
  FaMicrosoft,
  FaFileExcel,
  FaSlack,
} from "react-icons/fa";

import {
  SiClaude,
  SiGooglegemini,
  SiGoogleads,
  SiGoogleanalytics,
  SiGoogletagmanager,
  SiGooglesheets,
  SiAirtable,
  SiNotion,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiTailwindcss,
  SiVite,
  SiGit,
  SiGithub,
  SiGnubash,
  SiNetlify,
  SiVercel,
  SiSupabase,
  SiDocker,
  SiMeta,
  SiTiktok,
  SiAnthropic,
  SiModelcontextprotocol,
  SiTypescript,
  SiFastapi,
  SiPostgresql,
  SiJupyter,
  SiVitest,
} from "react-icons/si";

import { TbAddressBook, TbDatabase, TbBriefcase, TbSend } from "react-icons/tb";

// Two rows that scroll in opposite directions.
// To add a tool: add { icon, name } to the right row.
const ROWS = [
  {
    label: "AI, marketing and business tools",
    tools: [
      { icon: <SiClaude />, name: "Claude" },
      { icon: <SiGooglegemini />, name: "Gemini" },
      { icon: <SiGoogleads />, name: "Google Ads" },
      { icon: <SiGoogleanalytics />, name: "GA4" },
      { icon: <SiGoogletagmanager />, name: "Tag Manager" },
      { icon: <SiAnthropic />, name: "Anthropic API" },
      { icon: <SiModelcontextprotocol />, name: "MCP" },
      { icon: <SiMeta />, name: "Meta Ads" },
      { icon: <SiTiktok />, name: "TikTok Ads" },
      { icon: <TbAddressBook />, name: "Sales CRM" },
      { icon: <TbBriefcase />, name: "Salesforce" },
      { icon: <TbSend />, name: "Apollo.io" },
      { icon: <SiAirtable />, name: "Airtable" },
      { icon: <SiNotion />, name: "Notion" },
      { icon: <FaSlack />, name: "Slack" },
      { icon: <FaGoogle />, name: "Google Workspace" },
      { icon: <SiGooglesheets />, name: "Google Sheets" },
      { icon: <FaMicrosoft />, name: "Microsoft 365" },
      { icon: <FaFileExcel />, name: "Excel" },
    ],
  },
  {
    label: "Development and cloud",
    reverse: true,
    tools: [
      { icon: <FaAws />, name: "AWS" },
      { icon: <SiVercel />, name: "Vercel" },
      { icon: <SiSupabase />, name: "Supabase" },
      { icon: <SiDocker />, name: "Docker" },
      { icon: <FaAws />, name: "CloudFormation" },
      { icon: <SiPostgresql />, name: "PostgreSQL" },
      { icon: <SiFastapi />, name: "FastAPI" },
      { icon: <SiTypescript />, name: "TypeScript" },
      { icon: <SiReact />, name: "React" },
      { icon: <SiNodedotjs />, name: "Node.js" },
      { icon: <SiExpress />, name: "Express" },
      { icon: <SiJavascript />, name: "JavaScript" },
      { icon: <SiPython />, name: "Python" },
      { icon: <SiJupyter />, name: "Jupyter" },
      { icon: <SiVitest />, name: "Vitest" },
      { icon: <TbDatabase />, name: "SQL" },
      { icon: <SiHtml5 />, name: "HTML5" },
      { icon: <FaCss3Alt />, name: "CSS3" },
      { icon: <SiTailwindcss />, name: "Tailwind CSS" },
      { icon: <SiVite />, name: "Vite" },
      { icon: <SiGit />, name: "Git" },
      { icon: <SiGithub />, name: "GitHub" },
      { icon: <SiGnubash />, name: "Bash" },
      { icon: <SiNetlify />, name: "Netlify" },
    ],
  },
];

// Each tool hangs on a thin thread and sways, at its own height.
function ToolChip({ tool }) {
  return (
    <li className="tool-hang">
      <span className="tool-swing">
        <span className="tool-icon">{tool.icon}</span>
        <span className="tool-name">{tool.name}</span>
      </span>
    </li>
  );
}

export default function Technologies() {
  return (
    <section className="technologies" aria-labelledby="tools-heading">
      <div className="container" data-reveal>
        <p className="section-label">TOOLS I WORK WITH</p>
        <h2 id="tools-heading" className="tools-title">
          The stack behind the work
        </h2>
      </div>

      <div className="marquee-group">
        {ROWS.map((row) => (
          <div
            className={`marquee ${row.reverse ? "marquee-reverse" : ""}`}
            key={row.label}
          >
            {/* Screen readers get one plain list */}
            <ul className="sr-only" aria-label={row.label}>
              {row.tools.map((tool) => (
                <li key={tool.name}>{tool.name}</li>
              ))}
            </ul>

            {/* The moving track: the list twice, so the loop has no gap */}
            <div className="marquee-track" aria-hidden="true">
              {[0, 1].map((copy) => (
                <ul className="marquee-list" key={copy}>
                  {row.tools.map((tool) => (
                    <ToolChip tool={tool} key={tool.name} />
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
