const STATUS_STYLES = {
    published: {
      label: "Published",
      className: "bg-[#ECFDF3] text-[#027A48] border-[#ABEFC6]",
    },
    draft: {
      label: "Draft",
      className: "bg-[#FFFAEB] text-[#B54708] border-[#FEDF89]",
    },
  };
  
  export function ArticleStatusBadge({ status }) {
    const config = STATUS_STYLES[status] ?? {
      label: status || "Unknown",
      className: "bg-[#F2F4F7] text-[#344054] border-[#D0D5DD]",
    };
  
    return (
      <span
        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${config.className}`}
      >
        {config.label}
      </span>
    );
  }