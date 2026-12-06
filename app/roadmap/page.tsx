import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Code2,
  Container,
  GitBranch,
  Layers3,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";

const phases = [
  {
    number: "01",
    title: "Linux & Foundations",
    days: "DAY 01 — 30",
    duration: "30 DAYS",
    description:
      "Build the foundations of systems engineering. Master the command line, understand networks, and work confidently with Git.",
    topics: ["Linux", "Networking", "Bash", "Git & GitHub"],
    icon: Terminal,
    status: "CURRENT",
    progress: 0,
  },
  {
    number: "02",
    title: "Containerization",
    days: "DAY 31 — 55",
    duration: "25 DAYS",
    description:
      "Package applications and dependencies into portable containers using modern container technologies.",
    topics: ["Docker", "Docker Compose", "Images & Volumes"],
    icon: Container,
    status: "LOCKED",
    progress: 0,
  },
  {
    number: "03",
    title: "CI/CD Engineering",
    days: "DAY 56 — 80",
    duration: "25 DAYS",
    description:
      "Automate software delivery with reliable pipelines, continuous integration, and continuous deployment.",
    topics: ["GitHub Actions", "CI/CD", "Automation"],
    icon: Workflow,
    status: "LOCKED",
    progress: 0,
  },
  {
    number: "04",
    title: "Cloud Infrastructure",
    days: "DAY 81 — 105",
    duration: "25 DAYS",
    description:
      "Understand cloud infrastructure and deploy scalable applications using AWS services.",
    topics: ["AWS", "EC2", "S3", "IAM"],
    icon: Server,
    status: "LOCKED",
    progress: 0,
  },
  {
    number: "05",
    title: "Infrastructure & Orchestration",
    days: "DAY 106 — 145",
    duration: "40 DAYS",
    description:
      "Define infrastructure as code and orchestrate containerized applications in production environments.",
    topics: ["Terraform", "Kubernetes", "Helm"],
    icon: Layers3,
    status: "LOCKED",
    progress: 0,
  },
  {
    number: "06",
    title: "Monitoring & Production",
    days: "DAY 146 — 180",
    duration: "35 DAYS",
    description:
      "Bring everything together with observability, security practices, and real-world engineering projects.",
    topics: ["Prometheus", "Grafana", "DevSecOps", "Projects"],
    icon: ShieldCheck,
    status: "LOCKED",
    progress: 0,
  },
];

const milestones = [
  { day: "030", label: "Foundation Engineer", icon: Network },
  { day: "080", label: "Automation Engineer", icon: GitBranch },
  { day: "145", label: "Infrastructure Engineer", icon: Code2 },
  { day: "180", label: "DevOps Engineer", icon: ShieldCheck },
];

export default function RoadmapPage() {
  return (
    <AppShell>
      <div className="space-y-8 pb-12">
        <section className="relative overflow-hidden border border-[#333333] bg-[#171717]">
          <div className="absolute right-0 top-0 h-full w-1 bg-[#e32636]" />
          <div className="absolute -right-16 -top-24 size-80 rounded-full border border-[#292929]" />
          <div className="absolute -right-5 -top-12 size-56 rounded-full border border-[#292929]" />

          <div className="relative grid gap-8 p-6 md:grid-cols-[1fr_260px] md:p-10">
            <div>
              <div className="mb-5 flex items-center gap-2">
                <span className="size-2 bg-[#e32636]" />
                <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#ff6b75]">
                  ENGINEERING DEVELOPMENT PROGRAM
                </span>
              </div>

              <h1 className="max-w-2xl text-3xl font-black leading-tight tracking-tight text-[#f5f5f5] md:text-5xl">
                THE 180-DAY
                <br />
                <span className="text-[#e32636]">DEVOPS ROADMAP.</span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#999999]">
                A structured engineering journey from Linux fundamentals to
                production-ready DevOps skills. Learn, build, practice, and
                become an engineer who can deliver.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/tasks"
                  className="inline-flex h-11 items-center gap-3 bg-[#e32636] px-5 text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#c91f2e]"
                >
                  VIEW DAILY MISSIONS
                  <ArrowRight size={15} />
                </Link>
                <div className="inline-flex h-11 items-center gap-2 border border-[#383838] px-4 font-mono text-[10px] text-[#aaaaaa]">
                  <Clock3 size={14} />
                  180 DAYS / 6 PHASES
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center border-t border-[#333333] pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#777777]">
                OVERALL COMPLETION
              </p>
              <p className="mt-3 text-6xl font-black tracking-tighter text-[#f5f5f5]">
                0<span className="text-3xl text-[#777777]">%</span>
              </p>
              <div className="mt-5 h-1 overflow-hidden bg-[#333333]">
                <div className="h-full w-0 bg-[#e32636]" />
              </div>
              <div className="mt-3 flex justify-between font-mono text-[10px] text-[#777777]">
                <span>DAY 001</span>
                <span>DAY 180</span>
              </div>
              <p className="mt-5 border-l-2 border-[#e32636] pl-3 text-xs leading-5 text-[#999999]">
                Every expert was once a beginner. Start building today.
              </p>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { label: "TOTAL PHASES", value: "06", icon: Layers3 },
            { label: "LEARNING DAYS", value: "180", icon: BookOpen },
            { label: "PRACTICAL FOCUS", value: "100%", icon: Code2 },
            { label: "FINAL TARGET", value: "1", icon: ShieldCheck },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="border border-[#333333] bg-[#1c1c1c] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] tracking-[0.12em] text-[#777777]">
                    {stat.label}
                  </span>
                  <Icon size={15} className="text-[#e32636]" />
                </div>
                <p className="mt-4 text-2xl font-black text-[#f5f5f5]">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </section>

        <section>
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#e32636]">
                YOUR LEARNING PATH
              </p>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-[#f5f5f5]">
                Engineering Phases
              </h2>
              <p className="mt-1 text-xs text-[#777777]">
                Six structured stages. One engineering destination.
              </p>
            </div>
            <span className="hidden font-mono text-[10px] text-[#777777] sm:block">
              06 MODULES
            </span>
          </div>

          <div className="space-y-3">
            {phases.map((phase) => {
              const Icon = phase.icon;
              const current = phase.status === "CURRENT";

              return (
                <article
                  key={phase.number}
                  className={`group border bg-[#1c1c1c] transition-colors ${
                    current
                      ? "border-[#713036]"
                      : "border-[#333333] hover:border-[#555555]"
                  }`}
                >
                  <div className="flex flex-col gap-5 p-5 md:flex-row md:items-center md:p-6">
                    <div className="flex items-center gap-4 md:w-[220px] md:shrink-0">
                      <div
                        className={`flex size-12 shrink-0 items-center justify-center border ${
                          current
                            ? "border-[#713036] bg-[#301719] text-[#ff6b75]"
                            : "border-[#383838] bg-[#252525] text-[#888888]"
                        }`}
                      >
                        <Icon size={21} strokeWidth={1.7} />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] tracking-wider text-[#777777]">
                          PHASE {phase.number}
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-[#999999]">
                          {phase.days}
                        </p>
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-base font-bold text-[#f5f5f5]">
                          {phase.title}
                        </h3>
                        {current && (
                          <span className="border border-[#713036] bg-[#301719] px-2 py-1 font-mono text-[9px] font-bold tracking-wider text-[#ff6b75]">
                            CURRENT PHASE
                          </span>
                        )}
                      </div>
                      <p className="mt-2 max-w-2xl text-xs leading-6 text-[#999999]">
                        {phase.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {phase.topics.map((topic) => (
                          <span
                            key={topic}
                            className="border border-[#383838] bg-[#222222] px-2 py-1 font-mono text-[9px] text-[#aaaaaa]"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#333333] pt-4 md:w-[125px] md:shrink-0 md:flex-col md:items-end md:border-0 md:pt-0">
                      <div className="text-left md:text-right">
                        <p className="font-mono text-[10px] text-[#777777]">
                          {phase.duration}
                        </p>
                        <p
                          className={`mt-2 font-mono text-[10px] font-bold tracking-wider ${
                            current ? "text-[#ff6b75]" : "text-[#666666]"
                          }`}
                        >
                          {phase.status}
                        </p>
                      </div>
                      <div
                        className={`mt-0 flex size-8 items-center justify-center border transition-colors md:mt-3 ${
                          current
                            ? "border-[#e32636] bg-[#e32636] text-white"
                            : "border-[#383838] text-[#777777]"
                        }`}
                      >
                        {current ? (
                          <ArrowUpRight size={16} />
                        ) : (
                          <ChevronRight size={16} />
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="h-[2px] bg-[#292929]">
                    <div
                      className="h-full bg-[#e32636]"
                      style={{ width: `${phase.progress}%` }}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="border border-[#333333] bg-[#171717] p-5 md:p-7">
          <div className="mb-6">
            <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#e32636]">
              ENGINEERING MILESTONES
            </p>
            <h2 className="mt-2 text-lg font-bold text-[#f5f5f5]">
              Your destination checkpoints
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              return (
                <div key={milestone.day} className="relative border-l border-[#444444] pl-4">
                  <div className="absolute -left-[5px] top-0 size-[9px] bg-[#e32636]" />
                  <p className="font-mono text-[10px] tracking-wider text-[#e32636]">
                    DAY {milestone.day}
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <Icon size={16} className="text-[#999999]" />
                    <p className="text-xs font-semibold text-[#dddddd]">
                      {milestone.label}
                    </p>
                  </div>
                  <p className="mt-2 text-[10px] text-[#666666]">
                    {index === 0
                      ? "Master the fundamentals"
                      : index === 1
                        ? "Automate software delivery"
                        : index === 2
                          ? "Build scalable infrastructure"
                          : "Complete the full journey"}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col items-start justify-between gap-4 border border-[#333333] bg-[#1c1c1c] p-5 md:flex-row md:items-center md:p-6">
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center border border-[#713036] bg-[#301719] text-[#ff6b75]">
              <Terminal size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-[#f5f5f5]">
                Ready for your first mission?
              </p>
              <p className="mt-1 text-xs leading-5 text-[#888888]">
                Start with Linux fundamentals and build your engineering
                foundation one day at a time.
              </p>
            </div>
          </div>
          <Link
            href="/tasks"
            className="inline-flex h-10 shrink-0 items-center gap-2 bg-[#e32636] px-4 text-xs font-bold text-white transition-colors hover:bg-[#c91f2e]"
          >
            START LEARNING
            <ArrowRight size={15} />
          </Link>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#292929] pt-5 font-mono text-[9px] tracking-wider text-[#666666]">
          <span>OPS JOURNEY / 180-DAY ENGINEERING PROGRAM</span>
          <span>BUILD SKILLS. SHIP SYSTEMS. BECOME AN ENGINEER.</span>
        </div>
      </div>
    </AppShell>
  );
}
