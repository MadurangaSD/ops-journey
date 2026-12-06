"use client";

import Link from "next/link";
import { Bell, ChevronRight, Search } from "lucide-react";

export function Topbar() {
  return (
    <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-[#292929] bg-[#111111] px-5 md:px-8">
      <div className="flex items-center gap-2 text-[12px]">
        <Link href="/" className="text-[#999999] transition-colors hover:text-white">
          OPS
        </Link>
        <ChevronRight size={13} className="text-[#555555]" />
        <span className="font-medium text-[#f5f5f5]">Dashboard</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 border-r border-[#333333] pr-4 sm:flex">
          <span className="size-1.5 rounded-full bg-[#e32636]" />
          <span className="font-mono text-[11px] text-[#999999]">
            DAY 01 <span className="text-[#555555]">/ 180</span>
          </span>
        </div>
        <button type="button" aria-label="Search" className="flex size-9 items-center justify-center rounded-md text-[#999999] transition-colors hover:bg-[#252525] hover:text-white">
          <Search size={17} strokeWidth={1.7} />
        </button>
        <button type="button" aria-label="Notifications" className="relative flex size-9 items-center justify-center rounded-md text-[#999999] transition-colors hover:bg-[#252525] hover:text-white">
          <Bell size={17} strokeWidth={1.7} />
          <span className="absolute right-[7px] top-[7px] size-1.5 rounded-full bg-[#e32636]" />
        </button>
        <div className="ml-1 flex items-center gap-2.5 border-l border-[#333333] pl-4">
          <div className="flex size-8 items-center justify-center rounded-full bg-[#301719] text-[11px] font-semibold text-[#ff6b75]">
            SD
          </div>
          <div className="hidden sm:block">
            <p className="text-[11px] font-semibold text-[#f5f5f5]">My workspace</p>
            <p className="mt-0.5 text-[10px] text-[#999999]">DevOps learner</p>
          </div>
        </div>
      </div>
    </header>
  );
}
