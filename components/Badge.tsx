import type { Project } from "@/lib/data";
export default function Badge({
  p,
}: {
  p: Pick<Project, "status" | "statusLabel">;
}) {
  return p.status === "live" ? (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono text-[11px]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#4caf7d]" />
      {p.statusLabel}
    </span>
  ) : (
    <span className="inline-flex shrink-0 items-center rounded-full border border-dashed border-[#8a8a8a] px-3 py-1 font-mono text-[11px] text-[#b5b5b0]">
      {p.statusLabel}
    </span>
  );
}
