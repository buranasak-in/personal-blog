export const INITIAL_ADMIN_CATEGORIES = ["Cat", "General", "Inspiration"];

export const INITIAL_ADMIN_ARTICLES = [
  {
    id: "art-1",
    title:
      "Understanding Cat Behavior: Why Your Feline Friend Acts the Way They Do",
    category: "Cat",
    author: "Thompson P.",
    introduction: "Why cats behave the way they do in everyday routines.",
    content: "Full article content...",
    thumbnailUrl: "",
    status: "published",
    updatedAt: "2026-12-18",
  },
  {
    id: "art-2",
    title: "The Fascinating World of Cats: Why We Love Our Furry Friends",
    category: "Cat",
    author: "Thompson P.",
    introduction: "Cats have captivated human hearts for thousands of years.",
    content: "1. Independent Yet Affectionate\n\n...",
    thumbnailUrl: "",
    status: "published",
    updatedAt: "2026-12-19",
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: "notif-1",
    title: "New draft article created",
    description: "A new article was saved as draft and is waiting for review.",
    createdAt: "2 hours ago",
    read: false,
    targetPath: "/admin/articles",
    targetLabel: "View articles",
  },
  {
    id: "notif-2",
    title: "Category updated",
    description: "Articles linked to the renamed category were synced.",
    createdAt: "Yesterday",
    read: false,
    targetPath: "/admin/categories",
    targetLabel: "View categories",
  },
  {
    id: "notif-3",
    title: "Admin profile saved",
    description: "Profile details and avatar were updated successfully.",
    createdAt: "3 days ago",
    read: true,
    targetPath: "/admin/profile",
    targetLabel: "View profile",
  },
];