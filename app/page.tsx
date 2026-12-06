import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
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

const stats = [
  { label: "JOURNEY PROGRESS", value: "0%", detail: "180 days in total", icon: Layers3 },
  { label: "DAYS COMPLETED", value: "0", detail: "Your journey starts here", icon: CheckCircle2 },
  { label: "LEARNING HOURS", value: "0h", detail: "Time invested", icon: Clock3 },
  { label: "SKILLS EXPLORED", value: "0", detail: "Across 10 learning stages", icon: Code2 },
];

const roadmap = [
  { number: "01", title: "Linux & Command Line", description: "Build confidence with Linux fundamentals.", duration: "DAYS 01–20", icon: Terminal, status: "CURRENT" },
  { number: "02", title: "Git & GitHub", description: "Version control and collaborative workflows.", duration: "DAYS 21–35", icon: GitBranch, status: "UPCOMING" },
  { number: "03", title: "Networking Fundamentals", description: "Understand how systems communicate.", duration: "DAYS 36–50", icon: Network, status: "UPCOMING" },
  { number: "04", title: "Docker & Containers", description: "Package and run applications consistently.", duration: "DAYS 51–70", icon: Container, status: "UPCOMING" },
];

export default function Home() {
  return (
    <AppShell>
      <div className="space-y-8">

        {/* HERO */}
        <section className="relative overflow-hidden border border-[#333333] bg-[#151515] p-6 sm:p-8">
          <div className="absolute bottom-0 right-0 top-0 w-1 bg-[#e32636]" />
          <div className="absolute right-8 top-8 hidden opacity-[0.06] sm:block">
            <Terminal size={150} strokeWidth={1} />
          </div>

          <div className="relative">
            <div className="mb-5 flex items-center gap-2">
              <span className="size-2 bg-[#e32636]" />
              <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ff6b75]">
                ENGINEERING COMMAND CENTER / 001
              </p>
            </div>

            <h1 className="max-w-2xl text-3xl font-black uppercase leading-[1.1] tracking-[-0.045em] text-[#f5f5f5] sm:text-5xl">
              Execute your potential.
              <span className="block text-[#e32636]">Build your future.</span>
            </h1>

            <p className="mt-5 max-w-lg text-[12px] leading-6 text-[#999999] sm:text-[13px]">
              180 days. One mission. Develop practical DevOps engineering skills
              through structured learning, real-world projects and consistent execution.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/tasks"
                className="inline-flex h-11 items-center gap-3 bg-[#e32636] px-5 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#bd1f2d]"
              >
                Initialize mission <ArrowRight size={15} />
              </Link>
              <span className="font-mono text-[10px] tracking-wider text-[#777777]">
                CURRENT PHASE: <span className="text-[#eeeeee]">DAY 001 / 180</span>
              </span>
            </div>
          </div>
        </section>

        {/* PROGRESS */}
        <section className="border border-[#333333] bg-[#1c1c1c] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#888888]">
                MISSION PROGRESS
              </p>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="text-4xl font-black tracking-[-0.06em] text-white">00%</span>
                <span className="font-mono text-[10px] text-[#888888]">OVERALL COMPLETION</span>
              </div>
              <p className="mt-2 text-[11px] text-[#777777]">
                Your engineering journey starts with one step.
              </p>
            </div>

            <div className="w-full max-w-md">
              <div className="mb-3 flex justify-between font-mono text-[10px]">
                <span className="text-[#888888]">EXECUTION STATUS</span>
                <span className="text-[#e32636]">00 / 180 DAYS</span>
              </div>
              <div className="h-2 w-full bg-[#333333]">
                <div className="h-full w-0 bg-[#e32636]" />
              </div>
              <div className="mt-3 flex justify-between font-mono text-[9px] tracking-wider text-[#666666]">
                <span>START</span>
                <span>FOUNDATION</span>
                <span>ENGINEER</span>
              </div>
            </div>
          </div>
        </section>

        {/* STATISTICS */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#e32636]">
                01 / PERFORMANCE
              </p>
              <h2 className="mt-1 text-sm font-bold uppercase tracking-wide text-[#eeeeee]">
                Operational overview
              </h2>
            </div>
            <span className="hidden font-mono text-[9px] tracking-wider text-[#666666] sm:block">
              LIVE LEARNING METRICS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="border border-[#333333] bg-[#1c1c1c] p-5 transition-colors hover:border-[#e32636]"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[9px] font-bold tracking-wider text-[#888888]">
                      {stat.label}
                    </p>
                    <Icon size={17} strokeWidth={1.7} className="text-[#e32636]" />
                  </div>
                  <p className="mt-5 text-3xl font-black tracking-[-0.05em] text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] text-[#777777]">{stat.detail}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ROADMAP AND FOCUS */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.55fr_1fr]">

          {/* ROADMAP */}
          <div className="border border-[#333333] bg-[#1c1c1c]">
            <div className="flex items-center justify-between border-b border-[#333333] px-5 py-4">
              <div>
                <p className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#e32636]">
                  02 / DEVELOPMENT PATH
                </p>
                <h2 className="mt-1 text-sm font-bold uppercase text-white">
                  Learning roadmap
                </h2>
              </div>
              <Link
                href="/roadmap"
                className="flex items-center gap-1 font-mono text-[10px] text-[#aaaaaa] transition-colors hover:text-[#ff6b75]"
              >
                VIEW ALL <ArrowUpRight size={14} />
              </Link>
            </div>

            <div className="divide-y divide-[#333333]">
              {roadmap.map((stage) => {
                const Icon = stage.icon;
                const current = stage.status === "CURRENT";

                return (
                  <div
                    key={stage.number}
                    className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-[#242424]"
                  >
                    <div className={`flex size-10 shrink-0 items-center justify-center border ${
                      current
                        ? "border-[#743038] bg-[#301719] text-[#ff6b75]"
                        : "border-[#383838] bg-[#222222] text-[#888888]"
                    }`}>
                      <Icon size={18} strokeWidth={1.7} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] text-[#666666]">
                          {stage.number}
                        </span>
                        <h3 className="text-[12px] font-bold text-[#eeeeee]">
                          {stage.title}
                        </h3>
                        {current && (
                          <span className="border border-[#713038] bg-[#301719] px-2 py-0.5 font-mono text-[8px] font-bold tracking-wider text-[#ff6b75]">
                            ACTIVE
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[10px] text-[#888888]">
                        {stage.description}
                      </p>
                    </div>

                    <span className="hidden shrink-0 font-mono text-[9px] text-[#777777] sm:block">
                      {stage.duration}
                    </span>
                  </div>
                );
              })}
            </div>

            <Link
              href="/roadmap"
              className="flex items-center justify-center gap-2 border-t border-[#333333] py-4 font-mono text-[10px] font-bold tracking-wider text-[#aaaaaa] transition-colors hover:bg-[#242424] hover:text-[#ff6b75]"
            >
              EXPLORE COMPLETE ROADMAP <ArrowRight size={14} />
            </Link>
          </div>

          {/* TODAY'S MISSION */}
          <div className="flex flex-col border border-[#333333] bg-[#1c1c1c]">
            <div className="border-b border-[#333333] px-5 py-4">
              <p className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#e32636]">
                03 / CURRENT OBJECTIVE
              </p>
              <h2 className="mt-1 text-sm font-bold uppercase text-white">
                Today&apos;s mission
              </h2>
              <p className="mt-1 font-mono text-[9px] text-[#777777]">
                DAY 001 · LINUX FUNDAMENTALS
              </p>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="mb-5 flex size-12 items-center justify-center border border-[#713038] bg-[#301719] text-[#ff6b75]">
                <Terminal size={21} strokeWidth={1.8} />
              </div>

              <p className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#e32636]">
                FIRST DEPLOYMENT STARTS HERE
              </p>
              <h3 className="mt-3 text-xl font-black uppercase leading-tight tracking-[-0.035em] text-white">
                Master the terminal.
              </h3>
              <p className="mt-3 text-[11px] leading-6 text-[#999999]">
                Understand Linux, explore the terminal and learn how to navigate
                your development environment.
              </p>

              <div className="mt-6 space-y-3 border-t border-[#333333] pt-4">
                <div className="flex items-center gap-2 font-mono text-[10px] text-[#888888]">
                  <Clock3 size={14} className="text-[#e32636]" />
                  ESTIMATED TIME: 45 MIN
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-[#888888]">
                  <BookOpen size={14} className="text-[#e32636]" />
                  LEVEL: BEGINNER
                </div>
              </div>

              <div className="mt-auto pt-7">
                <Link
                  href="/tasks"
                  className="flex h-11 items-center justify-center gap-3 bg-[#e32636] px-4 font-mono text-[10px] font-bold tracking-wider text-white transition-colors hover:bg-[#bd1f2d]"
                >
                  EXECUTE FIRST MISSION <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ENGINEERING PRINCIPLE AND ACTIVITY */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="border border-[#333333] bg-[#1c1c1c] p-5">
            <div className="flex items-center gap-2">
              <Workflow size={17} className="text-[#e32636]" />
              <p className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#888888]">
                ENGINEERING PRINCIPLE / 001
              </p>
            </div>
            <p className="mt-5 text-lg font-bold uppercase leading-7 tracking-[-0.025em] text-white">
              Don&apos;t just learn the tools.
              <span className="block text-[#e32636]">
                Understand the systems.
              </span>
            </p>
            <p className="mt-3 text-[11px] leading-5 text-[#888888]">
              Build practical knowledge through consistent learning and hands-on projects.
            </p>
          </div>

          <div className="border border-[#333333] bg-[#1c1c1c] p-5">
            <div className="flex items-center gap-2">
              <Server size={17} className="text-[#e32636]" />
              <p className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#888888]">
                SYSTEM LOG / RECENT ACTIVITY
              </p>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex size-10 items-center justify-center border border-[#383838] bg-[#252525] text-[#888888]">
                <ShieldCheck size={18} />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#eeeeee]">
                  No activity recorded.
                </p>
                <p className="mt-1 text-[10px] text-[#777777]">
                  Complete your first task to initialize your activity log.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="flex flex-col justify-between gap-2 border-t border-[#333333] pt-5 font-mono text-[9px] tracking-wider text-[#666666] sm:flex-row">
          <span>OPS JOURNEY / ENGINEERING COMMAND CENTER</span>
          <span>BUILD SKILLS. BUILD SYSTEMS. BUILD YOUR FUTURE.</span>
        </footer>
      </div>
    </AppShell>
  );
}
