"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BookOpen,
  CalendarDays,
  ChevronRight,
  CircleHelp,
  Command,
  LayoutDashboard,
  Map,
  Settings2,
} from "lucide-react";

const navigation = [
  {
    label: "OPERATIONS",
    items: [
      { name: "Dashboard", href: "/", icon: LayoutDashboard },
      { name: "Learning roadmap", href: "/roadmap", icon: Map },
      { name: "Daily tasks", href: "/tasks", icon: CalendarDays },
    ],
  },
  {
    label: "WORKSPACE",
    items: [
      { name: "Learning journal", href: "/journal", icon: BookOpen },
      { name: "Progress & analytics", href: "/analytics", icon: Activity },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-[248px] shrink-0 flex-col  bg-[#111111]">
      <div className="flex h-[76px] items-center gap-3 border-b border-[#292929] px-6">
        <div className="flex size-9 items-center justify-center rounded-sm bg-[#e32636] text-white">
          <Command size={19} strokeWidth={2} />
        </div>

        <div>
          <p className="text-[13px] font-bold tracking-[0.13em] text-[#f5f5f5]">
            OPS JOURNEY
          </p>
          <p className="mt-0.5 font-mono text-[9px] tracking-[0.12em] text-[#777777]">
            ENGINEERING COMMAND
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-8">
        {navigation.map((section) => (
          <div key={section.label}>
            <p className="mb-3 px-3 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#666666]">
              {section.label}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group relative flex h-10 items-center gap-3 rounded-sm px-3 text-[13px] transition-colors ${
                      active
                        ? "bg-[#301719] font-semibold text-[#ff6b75]"
                        : "text-[#999999] hover:bg-[#1b1b1b] hover:text-[#f5f5f5]"
                    }`}
                  >
                    {active && (
                      <span className="absolute bottom-2 left-0 top-2 w-[3px] bg-[#e32636]" />
                    )}

                    <Icon size={17} strokeWidth={1.8} />
                    <span className="flex-1">{item.name}</span>

                    {active && (
                      <ChevronRight size={14} className="text-[#e32636]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-[#292929] p-4">
        <div className="mb-4 border border-[#333333] bg-[#151515] p-3">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold tracking-wider text-[#aaaaaa]">
              JOURNEY STATUS
            </span>
            <span className="font-mono text-[10px] text-[#e32636]">
              001 / 180
            </span>
          </div>

          <div className="h-[3px] overflow-hidden bg-[#333333]">
            <div className="h-full w-0 bg-[#e32636]" />
          </div>

          <p className="mt-3 text-[10px] text-[#777777]">
            Every engineer starts somewhere.
          </p>
        </div>

        <div className="space-y-1">
          <Link
            href="/help"
            className="flex h-9 items-center gap-3 rounded-sm px-3 text-[12px] text-[#888888] transition-colors hover:bg-[#1b1b1b] hover:text-white"
          >
            <CircleHelp size={16} />
            Help & resources
          </Link>

          <Link
            href="/settings"
            className="flex h-9 items-center gap-3 rounded-sm px-3 text-[12px] text-[#888888] transition-colors hover:bg-[#1b1b1b] hover:text-white"
          >
            <Settings2 size={16} />
            Settings
          </Link>
        </div>
      </div>
    </aside>
  );
}
