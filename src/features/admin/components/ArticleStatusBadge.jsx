const STATUS_STYLES = {
  published: {
    label: "Published",
    className: "bg-[#DCFCE7] text-[#166534] border-[#86EFAC]",
  },
  draft: {
    label: "Draft",
    className: "bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/45",
  },
};

export function ArticleStatusBadge({ status }) {
  const config = STATUS_STYLES[status] ?? {
    label: status || "Unknown",
    className: "bg-[#F4F1EA] text-[#6E6A63] border-[#C6A87C]/35",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-[0.12em] uppercase ${config.className}`}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-current"
        aria-hidden="true"
      />
      <span>{config.label}</span>
    </span>
  );
}
