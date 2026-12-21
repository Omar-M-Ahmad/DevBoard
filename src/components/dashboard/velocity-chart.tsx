"use client";

import { useState } from "react";
import { WEEKLY_VELOCITY } from "@/lib/mock-data";

export function VelocityChart() {
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const maxVal = Math.max(
    ...WEEKLY_VELOCITY.map((item) => Math.max(item.completed, item.created)),
    1
  );

  const totalCompleted = WEEKLY_VELOCITY.reduce((acc, d) => acc + d.completed, 0);
  const totalCreated = WEEKLY_VELOCITY.reduce((acc, d) => acc + d.created, 0);
  const activeMetric = WEEKLY_VELOCITY.find((item) => item.day === hoveredDay);

  return (
    <section
      aria-labelledby="velocity-chart-title"
      className="flex flex-col rounded-xl border border-white/[0.08] bg-[#111114] p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            id="velocity-chart-title"
            className="text-sm font-semibold tracking-tight text-zinc-100"
          >
            Weekly velocity
          </h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            Tasks completed vs. created over the last 7 days
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="inline-flex items-center gap-1.5 text-zinc-300">
            <span className="h-2 w-2 rounded-sm bg-indigo-500" aria-hidden="true" />
            Completed ({totalCompleted})
          </span>
          <span className="inline-flex items-center gap-1.5 text-zinc-400">
            <span className="h-2 w-2 rounded-sm bg-white/15" aria-hidden="true" />
            Created ({totalCreated})
          </span>
        </div>
      </div>

      {/* Hover summary bar */}
      <div className="mt-4 flex h-6 items-center text-xs text-zinc-400">
        {activeMetric ? (
          <span>
            <span className="font-medium text-zinc-100">{activeMetric.day}:</span>{" "}
            <span className="font-mono text-indigo-300">
              {activeMetric.completed}
            </span>{" "}
            completed,{" "}
            <span className="font-mono text-zinc-300">{activeMetric.created}</span>{" "}
            created
          </span>
        ) : (
          <span className="text-zinc-500">
            Hover any day to inspect daily throughput
          </span>
        )}
      </div>

      {/* CSS Bar Chart */}
      <div className="mt-3 grid h-44 grid-cols-7 items-end gap-2 border-b border-white/[0.06] pb-3 sm:gap-4">
        {WEEKLY_VELOCITY.map((item) => {
          const completedHeight = Math.max(8, Math.round((item.completed / maxVal) * 100));
          const createdHeight = Math.max(8, Math.round((item.created / maxVal) * 100));
          const isHovered = hoveredDay === item.day;

          return (
            <button
              key={item.day}
              type="button"
              onMouseEnter={() => setHoveredDay(item.day)}
              onMouseLeave={() => setHoveredDay(null)}
              onFocus={() => setHoveredDay(item.day)}
              onBlur={() => setHoveredDay(null)}
              aria-label={`${item.day}: ${item.completed} completed, ${item.created} created`}
              className="group flex h-full flex-col items-center justify-end gap-2 rounded-lg px-1 pt-2 transition-colors hover:bg-white/[0.03] focus:outline-none focus-visible:ring-1 focus-visible:ring-indigo-500"
            >
              <div className="flex h-full w-full max-w-[44px] items-end justify-center gap-1 sm:gap-1.5">
                <span
                  className={`w-full rounded-t-sm transition-all duration-300 ${
                    isHovered ? "bg-indigo-400" : "bg-indigo-500/85"
                  }`}
                  style={{ height: `${completedHeight}%` }}
                />
                <span
                  className={`w-full rounded-t-sm transition-all duration-300 ${
                    isHovered ? "bg-white/30" : "bg-white/[0.12]"
                  }`}
                  style={{ height: `${createdHeight}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-2 grid grid-cols-7 gap-2 text-center sm:gap-4">
        {WEEKLY_VELOCITY.map((item) => (
          <span
            key={item.day}
            className={`font-mono text-[11px] transition-colors ${
              hoveredDay === item.day ? "text-zinc-100" : "text-zinc-500"
            }`}
          >
            {item.day}
          </span>
        ))}
      </div>
    </section>
  );
}
