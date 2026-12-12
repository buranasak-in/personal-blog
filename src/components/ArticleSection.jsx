import { Search } from "lucide-react";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BlogCard } from "./BlogCard";

const CATEGORIES = ["Highlight", "Cat", "Inspiration", "General"];

export function ArticleSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-8">
      {/* หัวข้อ Section */}
      <h2 className="mb-6 text-2xl font-bold tracking-tight text-[#26231E]">
        Latest articles
      </h2>

      {/* กล่องค้นหาและเลือกหมวดหมู่ */}
      <div className="rounded-2xl bg-[#EFEEEC] p-4 sm:px-6 sm:py-4">
        {/* UI หน้าจอ Desktop */}
        <div className="hidden items-center justify-between gap-4 md:flex">
          <div className="flex items-center gap-2">
            {CATEGORIES.map((category, index) => {
              const isActive = index === 0;
              return (
                <button
                  key={category}
                  type="button"
                  className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-all duration-150 active:scale-95 ${
                    isActive
                      ? "bg-[#DFDDD9] text-[#26231E]"
                      : "text-[#7A756E] hover:bg-[#E5E3DF] hover:text-[#26231E]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-72">
            <Input
              type="text"
              placeholder="Search"
              aria-label="Search articles"
              className="h-10 rounded-lg border-[#D8D5D0] bg-white pr-9 text-sm text-[#26231E] placeholder:text-[#8A857E]"
            />
            <Search className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#7A756E]" />
          </div>
        </div>

        {/* UI หน้าจอ Mobile */}
        <div className="flex flex-col gap-4 md:hidden">
          <div className="relative w-full">
            <Input
              type="text"
              placeholder="Search"
              aria-label="Search articles"
              className="h-11 rounded-lg border-[#D8D5D0] bg-white pr-10 text-sm text-[#26231E] placeholder:text-[#8A857E]"
            />
            <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#7A756E]" />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#7A756E]">
              Category
            </span>
            <Select defaultValue="Highlight">
              <SelectTrigger
                aria-label="Category"
                className="h-11 w-full rounded-lg border-[#D8D5D0] bg-white px-3.5 text-sm text-[#26231E]"
              >
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* รายการการ์ดบทความ / ผลงาน (2 คอลัมน์บน Desktop) */}
      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
        <BlogCard
          image="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80"
          category="Cat"
          title="Understanding Cat Behavior: Why Your Feline Friend Acts the Way They Do"
          description="Dive into the curious world of cat behavior, exploring why cats knead, purr, and chase imaginary prey. This article helps pet owners decode their feline's actions and build stronger bonds."
          authorAvatar="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
          authorName="Thompson P."
          date="11 September 2024"
        />

        <BlogCard
          image="https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=900&q=80"
          category="Cat"
          title="The Fascinating World of Cats: Why We Love Our Furry Friends"
          description="Cats have captivated human hearts for thousands of years. Whether lounging in a sunny spot or playfully chasing a string, these furry companions bring warmth and comfort."
          authorAvatar="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
          authorName="Thompson P."
          date="11 September 2024"
        />
      </div>
    </section>
  );
}

export default ArticleSection;