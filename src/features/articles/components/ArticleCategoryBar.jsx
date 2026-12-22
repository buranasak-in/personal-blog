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
      <div className="hidden items-center gap-2 md:flex">
        {categories.map((item) => {
          const isSelected = !isSearchMode && item === activeCategory;

          return (
            <button
              key={item}
              type="button"
              disabled={isSelected}
              onClick={() => onSelectCategory?.(item)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-150 ${
                isSelected
                  ? "cursor-default bg-[#DAD6D1] text-[#26231E]"
                  : "cursor-pointer text-[#7A756E] hover:bg-[#F9F8F6] hover:text-[#26231E] active:scale-95"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Mobile: Category dropdown */}
      <div className="flex flex-col gap-1.5 md:hidden">
        <span className="text-xs font-medium text-[#7A756E]">Category</span>
        <Select
          value={isSearchMode ? "" : activeCategory}
          onValueChange={(nextValue) => onSelectCategory?.(nextValue)}
        >
          <SelectTrigger
            aria-label="Category"
            className="h-11 w-full cursor-pointer rounded-lg border-[#D8D5D0] bg-white px-3.5 text-sm text-[#26231E]"
          >
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((item) => (
              <SelectItem 
                key={item} 
                value={item}
                className="cursor-pointer"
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
