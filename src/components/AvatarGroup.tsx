type Props = {
  assignees: string[]; // initials
  max?: number;
};

export default function AvatarGroup({ assignees, max = 3 }: Props) {
  const shown = assignees.slice(0, max);
  const extra = assignees.length - shown.length;

  return (
    <div className="flex items-center">
      <div className="flex -space-x-2">
        {shown.map((a) => (
          <div
            key={a}
            title={a}
            className="h-8 w-8 rounded-full bg-zinc-900 text-white grid place-items-center text-[11px] font-semibold ring-2 ring-white"
          >
            {a}
          </div>
        ))}
      </div>

      {extra > 0 && (
        <div className="ml-2 text-xs text-zinc-600">+{extra}</div>
      )}
    </div>
  );
}
