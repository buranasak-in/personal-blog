import { Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  return (
    <nav className="w-full border-b border-[#e5e2df]">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <a href="/" className="text-2xl font-semibold text-[#2c2b27]">
          HS<span className="text-[#8caa8b]">.</span>
        </a>

        {/* Navigation Buttons (Desktop) */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            className="cursor-pointer rounded-full border border-[#aaa49d] px-8 py-2 text-sm font-medium text-[#2c2b27] transition-all duration-150 hover:bg-[#f0eeeb] active:scale-98"
          >
            Log in
          </button>

          <button
            type="button"
            className="cursor-pointer rounded-full bg-[#2c2b27] px-8 py-2 text-sm font-medium text-white transition-all duration-150 hover:opacity-95 active:scale-98 active:bg-[#080707]"
          >
            Sign up
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#2c2b27] transition-all duration-150 hover:bg-[#f0eeeb] active:scale-95"
              >
                <Menu className="h-5 w-5" />
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="w-60 rounded-2xl border-[#e5e2df] bg-white p-2.5 shadow-md"
            >
              <DropdownMenuItem className="cursor-pointer justify-center rounded-full border border-[#aaa49d] py-2.5 text-sm font-medium text-[#2c2b27] focus:bg-[#f0eeeb]">
                Log in
              </DropdownMenuItem>

              <DropdownMenuItem className="mt-1.5 cursor-pointer justify-center rounded-full bg-[#2c2b27] py-2.5 text-sm font-medium text-white focus:bg-[#080707] focus:text-white">
                Sign up
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
