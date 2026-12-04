/** Loading placeholder shown while a lookup is in flight. */
export function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/[0.08] dark:bg-[#101315]">
      <div className="flex items-center justify-between">
        <div className="h-6 w-40 rounded bg-slate-200 dark:bg-zinc-800" />
        <div className="h-8 w-8 rounded bg-slate-200 dark:bg-zinc-800" />
      </div>
      <div className="mt-3 flex gap-2">
        <div className="h-5 w-28 rounded bg-slate-200 dark:bg-zinc-800" />
        <div className="h-5 w-32 rounded bg-slate-200 dark:bg-zinc-800" />
      </div>
      <div className="mt-5 space-y-2">
        <div className="h-3 w-full rounded bg-slate-200 dark:bg-zinc-800" />
        <div className="h-3 w-11/12 rounded bg-slate-200 dark:bg-zinc-800" />
        <div className="h-3 w-3/4 rounded bg-slate-200 dark:bg-zinc-800" />
      </div>
      <div className="mt-6 flex gap-2 border-t border-slate-200 pt-4 dark:border-white/[0.07]">
        <div className="h-8 w-28 rounded bg-slate-200 dark:bg-zinc-800" />
        <div className="h-8 w-32 rounded bg-slate-200 dark:bg-zinc-800" />
        <div className="h-8 w-28 rounded bg-slate-200 dark:bg-zinc-800" />
      </div>
    </div>
  );
}
