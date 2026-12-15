import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import axios from "axios";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BlogCard } from "./BlogCard";


const CATEGORIES = ["Highlight", "Cat", "Inspiration", "General"];
const API_URL = "https://blog-post-project-api.vercel.app/posts";

export function ArticleSection() {
  const [category, setCategory] = useState("Highlight");
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchPosts() {
      try {
        setIsLoading(true);
        setError(null);

        const params = {
          page: 1,
          limit: 6,
        };

        if (category !== "Highlight") {
          params.category = category;
        }

        const response = await axios.get(API_URL, {
          params,
          signal: controller.signal,
        });

        setPosts(response.data.posts ?? []);
      } catch (err) {
        if (axios.isCancel(err)) return;
        setError("ไม่สามารถโหลดข้อมูลบทความได้ ลองใหม่อีกครั้ง");
      } finally {
        setIsLoading(false);
      }
    }
    fetchPosts();

    return () => controller.abort();
  }, [category]);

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
            {CATEGORIES.map((item) => {
              const isSelected = item === category;
              return (
                <button
                  key={item}
                  type="button"
                  disabled={isSelected}
                  onClick={() => setCategory(item)}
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
            <span className="text-xs font-medium text-[#7A756E]">Category</span>
            <Select
              value={category}
              onValueChange={(value) => setCategory(value)}
            >
              <SelectTrigger
                aria-label="Category"
                className="h-11 w-full rounded-lg border-[#D8D5D0] bg-white px-3.5 text-sm text-[#26231E]"
              >
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* รายการการ์ดบทความ / ผลงาน (2 คอลัมน์บน Desktop) */}
      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
        {posts.map((post) => (
          <BlogCard
            key={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            date={post.date}
          />
        ))}
      </div>
    </section>
  );
}

export default ArticleSection;
