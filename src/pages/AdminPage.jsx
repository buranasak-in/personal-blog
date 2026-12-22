import { useState } from "react";
import { toast } from "sonner";
import { Shield, Users, FileText, Trash2 } from "lucide-react";

const INITIAL_POSTS = [
  {
    id: "1",
    title: "Getting started with React Router v7",
    author: "Demo User",
    status: "Published",
    updatedAt: "Today",
  },
  {
    id: "2",
    title: "Mobile-first UI with Tailwind CSS",
    author: "Moodeng ja",
    status: "Draft",
    updatedAt: "Yesterday",
  },
];

export default function AdminPage({ currentUser, users = [] }) {
  const [posts, setPosts] = useState(INITIAL_POSTS);

  const handleToggleStatus = (postId) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              status: post.status === "Published" ? "Draft" : "Published",
              updatedAt: "Just now",
            }
          : post,
      ),
    );
    toast.success("Updated article status");
  };

  const handleDeletePost = (postId) => {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
    toast.success("Removed article");
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#26231E] text-white">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#26231E] sm:text-2xl">
              Admin panel
            </h1>
            <p className="text-sm text-[#7A756E]">
              Signed in as {currentUser?.name || "Admin"}
            </p>
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#E5E2DF] bg-white p-5">
          <div className="flex items-center justify-between text-[#7A756E]">
            <span className="text-sm font-medium">Registered members</span>
            <Users className="h-4 w-4" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#26231E]">
            {users.length}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E2DF] bg-white p-5">
          <div className="flex items-center justify-between text-[#7A756E]">
            <span className="text-sm font-medium">Articles</span>
            <FileText className="h-4 w-4" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#26231E]">
            {posts.length}
          </p>
        </div>
      </div>

      {/* Articles table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E2DF] bg-white">
        <div className="border-b border-[#EFECE6] px-5 py-4">
          <h2 className="text-base font-semibold text-[#26231E]">
            Manage articles
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-140 text-left text-sm">
            <thead className="border-b border-[#EFECE6] bg-[#F9F8F6] text-xs text-[#7A756E]">
              <tr>
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="px-5 py-3 font-medium">Author</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Updated</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE6]">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-[#FAF9F7]">
                  <td className="px-5 py-3.5 font-medium text-[#26231E]">
                    {post.title}
                  </td>
                  <td className="px-5 py-3.5 text-[#7A756E]">{post.author}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        post.status === "Published"
                          ? "bg-[#ECFDF3] text-[#027A48]"
                          : "bg-[#EFECE6] text-[#7A756E]"
                      }`}
                    >
                      {post.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-[#7A756E]">
                    {post.updatedAt}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(post.id)}
                        className="cursor-pointer rounded-full border border-[#D8D5D0] px-3 py-1 text-xs font-medium text-[#26231E] hover:bg-[#F3F1ED]"
                      >
                        Toggle status
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletePost(post.id)}
                        aria-label={`Delete ${post.title}`}
                        className="cursor-pointer rounded-full p-1.5 text-[#7A756E] hover:bg-[#FEF3F2] hover:text-[#E15566]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {posts.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-8 text-center text-sm text-[#7A756E]"
                  >
                    No articles left.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
