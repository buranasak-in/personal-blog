export function Navbar() {
  return (
    <nav className="w-full border-b border-[#e5e2df]">
      <div className="max-w-6xl mx-auto h-14 px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="text-2xl font-semibold text-[#2c2b27]">
          HS<span className="text-[#8caa8b]">.</span>
        </a>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-2">
          <button className="px-8 py-2 rounded-full border border-[#aaa49d] text-sm font-medium cursor-pointer transition-all duration-150 hover:bg-[#f0eeeb] active:scale-98">
            Log in
          </button>

          <button className="px-8 py-2 rounded-full bg-[#2c2b27] text-white text-sm font-medium cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-98">
            Sign up
          </button>
        </div>
      </div>
    </nav>
  );
}
