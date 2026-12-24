import { Link } from "react-router-dom";
import { FaLinkedinIn, FaGithub, FaGoogle } from "react-icons/fa";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    Icon: FaLinkedinIn,
  },
  {
    name: "GitHub",
    href: "https://github.com",
    Icon: FaGithub,
  },
  {
    name: "Website",
    href: "https://google.com",
    Icon: FaGoogle,
  },
];

const SOCIAL_LINK_CLASS =
  "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C6A87C]/35 bg-white/5 text-[#F4F1EA] transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#C6A87C] hover:text-[#141311] active:scale-95";

export function Footer() {
  return (
    <footer
      id="footer"
      className="scroll-mt-20 border-t border-[#C6A87C]/25 bg-[#141311] px-4 py-12 text-[#F4F1EA] sm:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 sm:flex-row">
        {/* Brand & Social */}
        <div className="flex flex-col items-center gap-4 sm:items-start">
          <Link
            to="/"
            className="font-editorial text-2xl font-semibold tracking-wide text-[#F4F1EA] transition-opacity hover:opacity-85"
          >
            LJ<span className="text-[#C6A87C]">.</span>{" "}
            <span className="font-sans text-[11px] font-medium tracking-[0.22em] text-[#C6A87C] uppercase">
              L’Essence Journal
            </span>
          </Link>

          <div className="flex items-center gap-3.5">
            <span className="text-[11px] font-medium tracking-[0.16em] text-[#A59E93] uppercase">
              Get in touch
            </span>
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className={SOCIAL_LINK_CLASS}
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <Link
          to="/"
          className="text-xs font-medium tracking-[0.16em] text-[#EAE3D5] uppercase underline decoration-[#C6A87C]/60 underline-offset-4 transition-colors hover:text-[#C6A87C]"
        >
          Home page
        </Link>
      </div>
    </footer>
  );
}

export default Footer;
