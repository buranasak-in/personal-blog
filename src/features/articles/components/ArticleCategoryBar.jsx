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
                  ? "cursor-default border-[#C6A87C]/60 bg-[#141311] text-[#F4F1EA] shadow-xs"
                  : "cursor-pointer border-transparent text-[#6E6A63] hover:border-[#9A7B4F]/60 hover:bg-[#FAF9F7] hover:text-[#141311] active:scale-98"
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
            className="h-12 w-full cursor-pointer rounded-full border-[#C6A87C]/55 bg-white px-4 py-3 text-xs font-medium tracking-widest text-[#141311] uppercase transition-colors focus:border-[#5C4326] focus:ring-[#C6A87C]/30 data-[state=open]:border-[#5C4326]"
          >
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-[#C6A87C]/50 bg-white py-1.5 text-[#141311] shadow-[0_14px_36px_rgba(20,19,17,0.12)]">
            {categories.map((item) => (
              <SelectItem
                key={item}
                value={item}
                className="min-h-11 cursor-pointer rounded-lg py-2.5 text-xs font-medium tracking-widest text-[#141311] uppercase data-highlighted:bg-[#141311]! data-highlighted:text-[#F4F1EA]! data-highlighted:**:text-[#F4F1EA]! data-selected:bg-[#141311]/10 data-selected:text-[#141311]"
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
