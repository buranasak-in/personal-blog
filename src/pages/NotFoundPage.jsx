import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="relative flex min-h-[calc(100vh-14rem)] w-full items-center justify-center overflow-hidden bg-linear-to-b from-[#F6F2E9] via-[#EDE5D6] to-[#E4D9C6] px-4 py-16 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(198,168,124,0.16),transparent_60%)]"
      />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center rounded-2xl border border-[#C6A87C]/35 bg-[#F4F1EA] px-6 py-12 shadow-[0_24px_60px_rgba(20,19,17,0.08)] sm:px-12">
        {/* ไอคอนเครื่องหมายตกใจในวงกลม */}
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C6A87C]/60 bg-[#141311] text-[#C6A87C] ring-4 ring-[#C6A87C]/20">
          <span className="font-editorial text-2xl leading-none font-medium">
            !
          </span>
        </div>

        <p className="mt-5 text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
          Error 404
        </p>

        {/* ข้อความ Page Not Found */}
        <h1 className="font-editorial mt-1.5 text-2xl font-medium tracking-tight text-[#141311] sm:text-3xl">
          Page Not Found
        </h1>

        <p className="mt-2.5 max-w-sm text-sm text-[#6E6A63]">
          The page you are looking for may have moved or is no longer available.
        </p>

        {/* ปุ่มกลับหน้าหลัก */}
        <Link
          to="/"
          className="mt-7 inline-flex items-center justify-center rounded-full border border-[#C6A87C]/50 bg-[#141311] px-8 py-3 text-xs font-medium tracking-[0.16em] text-[#F4F1EA] uppercase transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98"
        >
          Go To Homepage
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
