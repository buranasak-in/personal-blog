
function Navbar() {
  return (
    <nav className="w-full border-b border-[#e5e2df]">
      <div className="max-w-6xl mx-auto h-14 px-6 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="text-2xl font-semibold text-[#292621]">
          hh<span className="text-[#8caa8b]">.</span>
        </a>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-2">
          <button className="px-8 py-2 rounded-full border border-[#aaa49d] text-sm font-medium hover:bg-[#f0eeeb] transition">
            Log in
          </button>

          <button className="px-8 py-2 rounded-full bg-[#292621] text-white text-sm font-medium hover:bg-[#45403a] transition">
            Sign up
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;