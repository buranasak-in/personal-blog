import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ArticleCategoryBar({
  categories = [],
  activeCategory,
  isSearchMode = false,
  onSelectCategory,
  className = "",
}) {
  return (
    <div className={className}>
      {/* Desktop: Category tabs */}
      <div className="hidden flex-wrap items-center gap-1.5 md:flex">
        {categories.map((item) => {
          const isSelected = !isSearchMode && item === activeCategory;

          return (
            <button
              key={item}
              type="button"
              disabled={isSelected}
              onClick={() => onSelectCategory?.(item)}
              className={`rounded-full border px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors duration-150 ${
                isSelected
                  ? "cursor-default border-[#141311] bg-[#141311] text-[#F4F1EA]"
                  : "cursor-pointer border-transparent text-[#6E6A63] hover:border-[#C6A87C]/50 hover:bg-[#FAF9F7] hover:text-[#141311] active:scale-98"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Mobile: Category dropdown */}
      <div className="flex flex-col gap-1.5 md:hidden">
        <span className="text-[11px] font-medium tracking-[0.16em] text-[#8F7247] uppercase">
          Category
        </span>
        <Select
          value={isSearchMode ? "" : activeCategory}
          onValueChange={(nextValue) => onSelectCategory?.(nextValue)}
        >
          <SelectTrigger
            aria-label="Category"
            className="h-11 w-full cursor-pointer rounded-full border-[#E5E1D8] bg-[#FAF9F7] px-4 text-xs font-medium tracking-widest text-[#141311] uppercase focus:border-[#C6A87C] focus:ring-[#C6A87C]/30"
          >
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-[#E5E1D8] bg-[#FAF9F7]">
            {categories.map((item) => (
              <SelectItem
                key={item}
                value={item}
                className="cursor-pointer rounded-lg text-xs font-medium tracking-widest text-[#1C1A17] uppercase focus:bg-[#F2EFE9] focus:text-[#141311]"
              >
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

export default ArticleCategoryBar;
