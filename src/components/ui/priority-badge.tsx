import type { TaskPriority } from "@/lib/types";

const PRIORITY_STYLES: Record<TaskPriority, { text: string; bars: string }> = {
  Low: {
    text: "text-zinc-400",
    bars: "bg-zinc-500",
  },
  Medium: {
    text: "text-sky-300",
    bars: "bg-sky-400",
  },
  High: {
    text: "text-amber-300",
    bars: "bg-amber-400",
  },
  Urgent: {
    text: "text-rose-300",
    bars: "bg-rose-400",
  },
};

const ACTIVE_BARS: Record<TaskPriority, number> = {
  Low: 1,
  Medium: 2,
  High: 3,
  Urgent: 4,
};

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  const style = PRIORITY_STYLES[priority];
  const level = ACTIVE_BARS[priority];

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${style.text}`}
    >
      <span className="inline-flex items-end gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4].map((index) => (
          <span
            key={index}
            className={`w-[3px] rounded-full ${
              index <= level ? style.bars : "bg-white/10"
            }`}
            style={{ height: `${index * 2 + 3}px` }}
          />
        ))}
      </span>
      {priority}
    </span>
  );
}
