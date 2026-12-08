"use client";

import { useState, type PointerEvent } from "react";
import { Bell, Calendar, Folder, Inbox, Plus, Search, Share2, Star, Timer, Users } from "lucide-react";

// [title, person, date, progress out of 3]
type Task = [string, string, string, number];

const columns: { name: string; tone: string; tasks: Task[] }[] = [
  { name: "Planning", tone: "bg-gradient-to-br from-rose-300 via-rose-200 to-rose-100", tasks: [["Draft project roadmap", "Neha Sharma", "12 Dec", 1], ["Set quarterly goals", "Rohan Mehta", "15 Dec", 2], ["Map user journeys", "Kabir Singh", "21 Dec", 3]] },
  { name: "In progress", tone: "bg-gradient-to-br from-indigo-300 via-indigo-200 to-indigo-100", tasks: [["Build payment flow", "Isha Verma", "8 Dec", 1], ["Design help centre", "Rohan Mehta", "9 Dec", 2], ["Test checkout bugs", "Kabir Singh", "20 Dec", 2]] },
  { name: "Review", tone: "bg-gradient-to-br from-amber-300 via-yellow-200 to-yellow-100", tasks: [["Approve landing page", "Neha Sharma", "4 Dec", 2], ["Check SEO setup", "Isha Verma", "5 Dec", 1]] },
  { name: "Done", tone: "bg-gradient-to-br from-emerald-300 via-emerald-200 to-emerald-100", tasks: [["Launch brand refresh", "Kabir Singh", "1 Dec", 3], ["Migrate to new server", "Neha Sharma", "4 Dec", 3]] },
];

const board = "grid auto-cols-[72%] grid-flow-col gap-3 overflow-x-auto sm:auto-cols-[42%] lg:auto-cols-fr";

function After() {
  return (
    <div className="flex bg-[#fdfdf9] text-neutral-900">
      <div className="hidden flex-col items-center gap-3 py-5 pl-3 md:flex">
        {[Search, Share2, Star, Calendar, Inbox, Bell].map((Icon, i) => (
          <span key={i} className="relative rounded-full bg-white p-2.5 shadow-sm">
            <Icon size={15} />
            {i > 3 && <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500" />}
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1 space-y-4 p-3 sm:p-5">
      <div className="flex items-center justify-between">
        <b className="text-lg">✦ planza</b>
        <div className="flex gap-2 text-xs">
          <span className="rounded-full bg-neutral-900 px-4 py-2 text-white">Pipeline</span>
          <span className="hidden px-3 py-2 sm:block">Activity</span>
          <span className="hidden px-3 py-2 sm:block">Reports</span>
        </div>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs text-neutral-500">Task schedule</p>
          <p className="text-2xl font-semibold tracking-tight sm:text-3xl">Daily operations</p>
        </div>
        <div className="flex gap-6">
          {[["10", "Tasks"], ["2", "In review"], ["4", "People"]].map(([value, label]) => (
            <p key={label} className="text-[11px] text-neutral-500">
              {label}
              <span className="block text-2xl text-neutral-900">{value}</span>
            </p>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex gap-2">
          <span className="rounded-full bg-neutral-900 px-4 py-2 text-white">Active 8</span>
          <span className="rounded-full bg-white px-4 py-2">Completed 2</span>
        </div>
        <div className="flex min-w-[180px] items-center gap-3 rounded-full bg-white px-4 py-2">
          Sprint
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-200">
            <span className="block h-full w-[68%] rounded-full bg-gradient-to-r from-indigo-400 to-rose-400" />
          </span>
          68%
        </div>
      </div>

      <div className={board}>
        {columns.map((column) => (
          <div key={column.name} className="space-y-2">
            <p className="flex justify-between text-xs font-medium">
              {column.name} <span>{column.tasks.length}</span>
            </p>
            <div className={`h-1 rounded-full ${column.tone}`} />
            {column.tasks.map(([title, person, date, progress]) => (
              <div key={title} className={`rounded-xl p-4 shadow transition duration-300 hover:-translate-y-1 hover:-rotate-1 hover:shadow-xl ${column.tone}`}>
                <div className="flex justify-between gap-2 text-xs font-semibold">
                  {title} <span>•••</span>
                </div>
                <div className="mt-3 flex gap-1">
                  {[1, 2, 3].map((n) => (
                    <span key={n} className={`h-0.5 flex-1 ${n <= progress ? "bg-neutral-900" : "bg-black/15"}`} />
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-[10px] text-white">
                    {person.split(" ").map((w) => w[0]).join("")}
                  </span>
                  <p className="text-xs">
                    {person}
                    <span className="block text-[10px] text-neutral-600">{date}</span>
                  </p>
                </div>
              </div>
            ))}
            {column.tasks.length < 3 && (
              <div className="flex h-32 items-center justify-center gap-2 rounded-3xl border border-dashed border-neutral-300 bg-[repeating-linear-gradient(135deg,transparent_0_6px,rgba(0,0,0,0.05)_6px_8px)] text-xs">
                <span className="rounded-full bg-white px-4 py-2 shadow-sm">Drop task here</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mx-auto flex w-max gap-2 rounded-full bg-white p-2 shadow-xl">
        {[Folder, Users, Plus, Timer, Calendar].map((Icon, i) => (
          <span key={i} className={`rounded-full p-2.5 ${i === 2 ? "bg-neutral-900 text-white" : "bg-neutral-100"}`}>
            <Icon size={16} />
          </span>
        ))}
      </div>
      </div>
    </div>
  );
}

// Older design: styled, but boxy, cramped and hard to scan
function Before() {
  return (
    <div className="flex h-full overflow-hidden bg-slate-200 text-slate-700" style={{ fontFamily: "Arial, sans-serif" }}>
      <div className="hidden w-36 shrink-0 flex-col bg-slate-800 text-xs text-slate-300 sm:flex">
        <p className="bg-blue-700 p-3 font-bold text-white">PLANZA ADMIN</p>
        {["Dashboard", "Pipeline", "Activity", "Comments", "Reports", "Settings"].map((item) => (
          <p key={item} className={`border-b border-slate-700 p-3 ${item === "Pipeline" ? "bg-slate-600 font-bold text-white" : ""}`}>▸ {item}</p>
        ))}
        <p className="mt-auto border-t border-slate-700 p-3 text-[10px]">Logged in as: Admin</p>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3">
        <div className="flex items-center justify-between border border-slate-400 bg-gradient-to-b from-white to-slate-300 p-2 text-xs">
          <b>Daily Operations</b>
          <span className="border border-blue-800 bg-blue-600 px-2 py-0.5 text-white">+ Add Task</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 border border-slate-400 bg-slate-100 p-2 text-[11px]">
          <span>Search:</span>
          <span className="w-32 border border-slate-400 bg-white px-1">&nbsp;</span>
          <span className="border border-slate-400 bg-slate-200 px-2">Go</span>
          <span className="border border-slate-400 bg-white px-2">All owners ▾</span>
          <span className="ml-auto">Total: 10 | Sprint: 68%</span>
        </div>

        <div className={`min-h-0 flex-1 ${board}`}>
          {columns.map((column) => (
            <div key={column.name} className="border border-slate-400 bg-white">
              <p className="bg-gradient-to-b from-blue-500 to-blue-700 p-2 text-xs font-bold text-white">
                {column.name} ({column.tasks.length})
              </p>
              {column.tasks.map(([title, person, date, progress]) => (
                <div key={title} className="m-1 border border-slate-300 bg-slate-50 p-2 text-[11px] leading-tight">
                  <b className="text-blue-800 underline">{title}</b>
                  <p>Owner: {person}</p>
                  <p>Due: {date}</p>
                  <p>Progress: {Math.round((progress / 3) * 100)}%</p>
                  <div className="h-2 border border-slate-400 bg-white">
                    <div className="h-full bg-green-600" style={{ width: `${(progress / 3) * 100}%` }} />
                  </div>
                  <div className="mt-1 flex gap-1">
                    {["View", "Edit"].map((action) => (
                      <span key={action} className="border border-slate-400 bg-slate-200 px-2">{action}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <p className="border border-slate-400 bg-slate-100 px-2 py-1 text-[10px]">Showing 10 of 10 records | Page 1 of 1</p>
      </div>
    </div>
  );
}


export default function KanbanBeforeAfter() {
  const [showBefore, setShowBefore] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    setPos({ x: e.clientX - box.left, y: e.clientY - box.top });
  };

  return (
    <section className="bg-[#f3f4f6] px-4 py-12 md:px-12 lg:py-20">
      <div className="mx-auto max-w-[1100px] overflow-hidden rounded-2xl bg-neutral-900 shadow-2xl">
        <div className="flex items-center gap-2 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
          <span className="mx-auto text-xs text-neutral-400">
            {showBefore ? "Before redesign" : "After redesign"}
          </span>
        </div>

        <div
          className="relative grid cursor-pointer"
          onClick={() => setShowBefore((v) => !v)}
          onPointerMove={follow}
          onPointerLeave={() => setPos(null)}
        >
          <div aria-hidden={showBefore} className={`min-w-0 transition-opacity duration-500 [grid-area:1/1] ${showBefore ? "pointer-events-none opacity-0" : "opacity-100"}`}>
            <After />
          </div>
          <div aria-hidden={!showBefore} className={`relative min-w-0 transition-opacity duration-500 [grid-area:1/1] ${showBefore ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <div className="absolute inset-0">
              <Before />
            </div>
          </div>

          <button
            type="button"
            style={pos ? { left: pos.x, top: pos.y } : undefined}
            className="absolute bottom-4 left-1/2 flex h-24 w-24 -translate-x-1/2 flex-col items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-xs text-black shadow-2xl sm:h-32 sm:w-32 sm:text-sm [@media(hover:hover)]:bottom-auto [@media(hover:hover)]:top-1/2 [@media(hover:hover)]:-translate-y-1/2"
          >
            Click to see
            <b className="text-lg sm:text-xl">{showBefore ? "After" : "Before"}</b>
          </button>
        </div>
      </div>
    </section>
  );
}


