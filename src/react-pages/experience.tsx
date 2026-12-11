import { ArrowUpRight } from "@phosphor-icons/react";
import PageHeader from "@/components/elements/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface TimelineEntry {
  period: string;
  location: string;
  role: string;
  title: string;
  summary: string;
  tags: string[];
  link?: {
    label: string;
    href: string;
  };
}

const timeline: TimelineEntry[] = [
  {
    period: "May 2026 – Present",
    location: "Vancouver, BC",
    role: "Private Project",
    title: "Sandboxed AI Agent Infrastructure (skep)",
    summary:
      "Built skep — a local-first supervisor for AI coding agents with Linux Landlock OS sandboxing, outbound network controls, disposable git worktrees, independent clean-checkout patch verification, and human approval gates. Evolved from earlier open prototypes (Beekeeper, agent-policy-gate, Foundation CLI); originally launched open source in July 2026, and current development is private.",
    tags: ["Python", "Landlock", "Linux", "Agents", "Security", "Private"],
    link: {
      label: "Read the July 2026 launch story",
      href: "/blog/beekeeper-fcli-skep-journey",
    },
  },
  {
    period: "Dec 2025 – Feb 2026",
    location: "Vancouver, BC",
    role: "Education & Systems",
    title: "Network Administration & Security Diploma · Custom Multi-App SSO",
    summary:
      "Completed a Canadian Post-Degree Graduate Diploma in Network Administration & Security while building a centralized multi-app SSO portal (sso.amend.id) with local JWT verification and Just-In-Time user provisioning across the Amend suite.",
    tags: ["TypeScript", "JWT", "Network Security", "Linux", "React"],
  },
  {
    period: "Oct 2023 – Jan 2025",
    location: "Canada",
    role: "Backend & Identity",
    title: "Amend iD Ecosystem & AuthWAPI",
    summary:
      "Built web frontends and backend services for Amend iD and Amend Notes, then extracted AuthWAPI — a reusable, Docker-ready Auth-as-a-Service API in strict TypeScript with bcrypt hooks, SHA-256 reset tokens, Sharp-to-S3 image compression, structured logging, and graceful shutdown.",
    tags: ["TypeScript", "Express", "MongoDB", "AWS S3", "Docker"],
    link: {
      label: "AuthWAPI on GitHub",
      href: "https://github.com/Anmolnoor/authwapi",
    },
  },
  {
    period: "May – Sep 2023",
    location: "India",
    role: "Frontend Engineer",
    title: "Huddle01",
    summary:
      "Frontend Engineer (part-time and full-time) building real-time WebRTC video and audio interfaces.",
    tags: ["TypeScript", "React", "Next.js", "WebRTC"],
    link: {
      label: "Huddle01",
      href: "https://huddle01.com/",
    },
  },
  {
    period: "Jan – Aug 2023",
    location: "Founder",
    role: "Full-Stack Platform",
    title: "Dynamic Nexus Solutions (Vendro Commerce)",
    summary:
      "Architected and built an end-to-end commerce platform from scratch: multi-location inventory, product variants, Razorpay payments, EasyPost shipping integration, AWS S3 media uploads, a Next.js/Mantine merchant admin panel, and a React storefront.",
    tags: ["TypeScript", "Next.js", "Express", "MongoDB", "Mantine", "EasyPost"],
    link: {
      label: "View Vendro",
      href: "/vendro",
    },
  },
  {
    period: "2022",
    location: "India",
    role: "Hackathon",
    title: "Chain-Commerce (Solana Riptide)",
    summary:
      "Built Chain-Commerce for the Solana Riptide Hackathon — a 5-service Solana Pay prototype for zero-account QR checkout and reusable wallet-bound shipping identity.",
    tags: ["TypeScript", "Next.js", "Solana Pay", "Redux"],
  },
  {
    period: "2020 – 2021",
    location: "India · B.Tech CSE",
    role: "Foundations & Internships",
    title: "Early Full-Stack, Mobile & Systems Roots",
    summary:
      "Built early full-stack e-commerce, mobile, and Go applications during Computer Science & Engineering studies alongside internships and training at SWPL (MERN Stack), Techlive Solutions, Fortec Solutions (React Native), Solitaire Infosys (Android), and Autumn Leaves Solutions.",
    tags: ["JavaScript", "MERN", "React Native", "Go", "Dart"],
  },
];

const Experience = () => {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        eyebrow="Experience"
        title="Timeline"
        description="Six years of building across full-stack commerce, identity & auth systems, network security, and sandboxed AI agent infrastructure."
      />

      <ol role="list" className="relative space-y-6 border-l border-border pl-6">
        {timeline.map((item) => {
          const isExternal = item.link?.href.startsWith("http") ?? false;
          return (
            <li key={`${item.period}-${item.title}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-background bg-primary"
              />
              <Card className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                    {item.period} · {item.location}
                  </p>
                  <Badge variant="secondary" className="font-mono text-xs">
                    {item.role}
                  </Badge>
                </div>

                <h2 className="mt-2 font-mono text-lg font-bold tracking-tight">
                  {item.title}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant={tag === "Private" ? "outline" : "neon"}
                        className="rounded-sm font-mono font-medium"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {item.link && (
                    <a
                      href={item.link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer" : undefined}
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item.link.label}
                      {isExternal ? (
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      ) : (
                        <span aria-hidden="true">→</span>
                      )}
                    </a>
                  )}
                </div>
              </Card>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default Experience;
