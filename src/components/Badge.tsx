type Props = {
  variant: "status" | "priority";
  value: string;
};

export default function Badge({ variant, value }: Props) {
  const statusMap: Record<string, string> = {
    Planned: "bg-sky-100 text-sky-800",
    "In Progress": "bg-amber-100 text-amber-800",
    Completed: "bg-emerald-100 text-emerald-800",
    "On Hold": "bg-zinc-200 text-zinc-800",
  };

  const priorityMap: Record<string, string> = {
    Low: "bg-zinc-100 text-zinc-700",
    Medium: "bg-indigo-100 text-indigo-800",
    High: "bg-rose-100 text-rose-800",
  };

  const cls =
    variant === "status"
      ? statusMap[value] || "bg-zinc-100 text-zinc-700"
      : priorityMap[value] || "bg-zinc-100 text-zinc-700";

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${cls}`}>
      {value}
    </span>
  );
}
