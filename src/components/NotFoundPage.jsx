import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[65vh] w-full max-w-6xl flex-col items-center justify-center px-4 py-16 text-center">
      {/* ไอคอนเครื่องหมายตกใจในวงกลม */}
      <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#26231E] text-[#26231E]">
        <span className="text-2xl font-bold leading-none">!</span>
      </div>

      {/* ข้อความ Page Not Found */}
      <h1 className="mt-5 text-xl font-bold text-[#26231E] sm:text-2xl">
        Page Not Found
      </h1>

      {/* ปุ่มกลับหน้าหลัก */}
      <Link
        to="/"
        className="mt-6 inline-flex items-center justify-center rounded-full bg-[#2c2b27] px-6 py-3 text-xs font-medium text-white transition-all duration-150 hover:opacity-95 active:scale-98 active:bg-[#080707]"
      >
        Go To Homepage
      </Link>
    </main>
  );
}

export default NotFoundPage;
