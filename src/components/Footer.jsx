import { FaLinkedinIn, FaGithub, FaGoogle } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-[#EFEEEC] px-4 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        {/* ด้านซ้าย: Get in touch + Social Icons */}
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-[#2c2b27]">
            Get in touch
          </span>
          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2c2b27] text-white cursor-pointer transition-all duration-150 hover:scale-105 hover:opacity-90 active:scale-98 active:bg-[#080707]"
            >
              <FaLinkedinIn className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2c2b27] text-white cursor-pointer transition-all duration-150 hover:scale-105 hover:opacity-90 active:scale-98 active:bg-[#080707]"
            >
              <FaGithub className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://google.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Website"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2c2b27] text-white cursor-pointer transition-all duration-150 hover:scale-105 hover:opacity-90 active:scale-98 active:bg-[#080707]"
            >
              <FaGoogle className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* ด้านขวา: ลิงก์ Home page */}
        <a
          href="/"
          className="text-sm font-medium text-[#26231E] underline underline-offset-4 transition-opacity hover:opacity-75"
        >
          Home page
        </a>
      </div>
    </footer>
  );
}