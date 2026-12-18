import { useEffect, useState } from "react";

import axios from "axios";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BlogCard } from "./BlogCard";
import { ArticleSearchBox } from "./ArticleSearchBox";

const CATEGORIES = ["Highlight", "Cat", "Inspiration", "General"];
const API_URL = "https://blog-post-project-api.vercel.app/posts";

export function ArticleSection() {
  
  const [category, setCategory] = useState("Highlight");
  
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // State สำหรับโหมดแสดงผล BlogCard จากการกด Enter / แว่นขยาย
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [resetSearchSignal, setResetSearchSignal] = useState(0);

  const isSearchMode = searchKeyword.length > 0;

  useEffect(() => {
    if (isSearchMode) return;

    const controller = new AbortController();
    async function fetchPosts() {
      const isFirstPage = page === 1;
      try {
        if (isFirstPage) {
          setIsLoading(true);
        } else {
          setIsLoadingMore(true);
        }
        setError(null);

        const params = {
          page,
          limit: 6,
        };

        if (category !== "Highlight") {
          params.category = category;
        }

        
        const response = await axios.get(API_URL, {
          params,
          signal: controller.signal,
        });

        const fetchedPosts = response.data.posts ?? [];
        setTotalPosts(response.data.totalPosts ?? 0);

        if (isFirstPage) {
          setPosts(fetchedPosts);
        } else {
          setPosts((prevPosts) => {
            const existingIds = new Set(prevPosts.map((item) => item.id));
            const uniqueNewPosts = fetchedPosts.filter(
              (item) => !existingIds.has(item.id),
            );
            return [...prevPosts, ...uniqueNewPosts];
          });
        }
      } catch (err) {
        if (axios.isCancel(err)) return;
        setError("ไม่สามารถโหลดข้อมูลบทความได้ ลองใหม่อีกครั้ง");
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    }

    fetchPosts();

    return () => controller.abort();
  }, [category, page, isSearchMode]);

  const handleSearchSubmit = (keyword, matchedPosts) => {
    setSearchKeyword(keyword);
    setSearchResults(matchedPosts);
  };

  const handleSearchClear = () => {
    setSearchKeyword("");
    setSearchResults([]);
  };

  const handleCategoryChange = (nextCategory) => {
    setSearchKeyword("");
    setSearchResults([]);
    setResetSearchSignal((prev) => prev + 1);
    setCategory(nextCategory);
    setPage(1);
  };

  const displayedPosts = isSearchMode ? searchResults : posts;
  const hasMorePosts = !isSearchMode && posts.length < totalPosts;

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
              const isSelected = !isSearchMode && item === category;
              return (
                <button
                  key={item}
                  type="button"
                  disabled={isSelected}
                  onClick={() => handleCategoryChange(item)}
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

          <ArticleSearchBox
            className="w-72"
            onSearchSubmit={handleSearchSubmit}
            onSearchClear={handleSearchClear}
            resetSignal={resetSearchSignal}
          />
        </div>

        {/* UI หน้าจอ Mobile */}
        <div className="flex flex-col gap-4 md:hidden">
          <ArticleSearchBox
            className="w-full max-w-none"
            onSearchSubmit={handleSearchSubmit}
            onSearchClear={handleSearchClear}
            resetSignal={resetSearchSignal}
          />

          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#7A756E]">Category</span>
            <Select
              value={isSearchMode ? "" : category}
              onValueChange={handleCategoryChange}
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

      {/* สถานะ Loading / Error / รายการการ์ดบทความ */}
      {isLoading && !isSearchMode ? (
        <div className="mt-8 flex flex-col items-center justify-center gap-2.5 py-16 text-xs font-medium tracking-wide text-[#7A756E]">
          
          <span className="h-5 w-5 animate-spin rounded-full border-[1.5px] border-[#D8D5D0] border-t-[#7A756E]" />
          <span>Loading...</span>
        </div>
      ) : error && !isSearchMode ? (
        <div className="mt-8 py-12 text-center text-sm text-red-600">
          {error}
        </div>
      ) : displayedPosts.length === 0 ? (
        <div className="mt-8 py-12 text-center text-sm text-[#7A756E]">
          No articles found.
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
            {displayedPosts.map((post) => (
              <BlogCard
                key={post.id}
                id={post.id}
                image={post.image}
                category={post.category}
                title={post.title}
                description={post.description}
                author={post.author}
                date={post.date}
                avatar={post.avatar}
              />
            ))}
          </div>

          {hasMorePosts && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                disabled={isLoadingMore}
                onClick={() => setPage((prevPage) => prevPage + 1)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#aaa49d] bg-white px-7 py-3 text-sm font-medium text-[#26231E] transition-all duration-150 hover:scale-102 hover:border-[#7A756E] hover:bg-[#F9F8F6] active:scale-98 disabled:cursor-not-allowed disabled:opacity-60"
              >
                
                {isLoadingMore && (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-[1.5px] border-[#D8D5D0] border-t-[#26231E]" />
                )}
                <span>{isLoadingMore ? "Loading..." : "View more"}</span>
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default ArticleSection;
