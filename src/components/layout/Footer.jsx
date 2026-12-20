import { FaLinkedinIn, FaGithub, FaGoogle } from "react-icons/fa";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    Icon: FaLinkedinIn,
    bgClass: "bg-[#2c2b27]",
  },
  {
    name: "GitHub",
    href: "https://github.com",
    Icon: FaGithub,
    bgClass: "bg-[#2c2b27]",
  },
  {
    name: "Website",
    href: "https://google.com",
    Icon: FaGoogle,
    bgClass: "bg-[#393835]",
  },
];

const SOCIAL_LINK_BASE_CLASS =
  "flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-white transition-all duration-150 hover:scale-105 hover:opacity-95 active:scale-98 active:bg-[#080707]";

export function Footer() {
  return (
    <footer className="bg-[#EFEEEC] px-4 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-[#2c2b27]">
            Get in touch
          </span>
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ name, href, Icon, bgClass }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                className={`${SOCIAL_LINK_BASE_CLASS} ${bgClass}`}
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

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

export default Footer;
