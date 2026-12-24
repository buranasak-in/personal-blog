import { DEFAULT_AUTHOR_AVATAR } from "@/features/articles/constants/articles";

const HERO_CONTENT = {
  eyebrow: "L’ESSENCE JOURNAL · ISSUE 01",
  headingLines: ["Stay Informed,", "Stay Inspired"],
  leadLines: [
    "Discover a World of Knowledge at Your",
    "Fingertips. Your Daily Dose of Inspiration",
    "and Information.",
  ],
  authorImage: DEFAULT_AUTHOR_AVATAR,
  authorAlt: "Author with a cat outdoors",
  authorLabel: "— Author",
  authorName: "Shine In.",
  bioParagraphs: [
    "I am a pet enthusiast and freelance writer who specializes in animal behavior and care. With a deep love for cats, I enjoy sharing insights on feline companionship and wellness.",
    "When I’m not writing, I spend time volunteering at my local animal shelter, helping cats find loving homes.",
  ],
};

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-56px)] items-center overflow-hidden bg-[#141311] px-6 py-16 text-[#F4F1EA] md:py-20">
      {/* Subtle warm radial glow so dark doesn't feel flat */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(198,168,124,0.12),transparent_62%)]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-[1fr_318px_1fr] md:gap-10">
        {/* Left: Editorial headline */}
        <div className="text-center md:text-right">
          <p className="mb-3 text-[11px] font-medium tracking-[0.24em] text-[#C6A87C] uppercase">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1 className="font-editorial text-4xl leading-[1.08] font-medium tracking-tight text-[#F4F1EA] md:text-[52px]">
            {HERO_CONTENT.headingLines[0]}
            <br />
            <span className="italic text-[#EAE3D5]">
              {HERO_CONTENT.headingLines[1]}
            </span>
          </h1>

          <div className="mx-auto my-5 h-px w-12 bg-[#C6A87C]/50 md:mr-0 md:ml-auto" />

          <p className="text-sm leading-6 text-[#C7C0B5]">
            {HERO_CONTENT.leadLines[0]}
            <br className="hidden md:block" />
            {HERO_CONTENT.leadLines[1]}
            <br className="hidden md:block" />
            {HERO_CONTENT.leadLines[2]}
          </p>
        </div>

        {/* Center: Framed portrait */}
        <div className="mx-auto w-full max-w-xs md:w-79.5 md:max-w-none">
          <div className="relative rounded-2xl border border-[#C6A87C]/30 p-2">
            <div className="aspect-4/5 w-full overflow-hidden rounded-xl bg-[#1D1B18] md:h-109">
              <img
                src={HERO_CONTENT.authorImage}
                alt={HERO_CONTENT.authorAlt}
                className="h-full w-full object-cover object-top transition duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Right: Author bio */}
        <div className="mx-auto max-w-sm text-left md:mx-0">
          <span className="text-xs tracking-[0.18em] text-[#C6A87C] uppercase">
            {HERO_CONTENT.authorLabel}
          </span>

          <h2 className="font-editorial mt-1.5 text-3xl font-medium text-[#F4F1EA]">
            {HERO_CONTENT.authorName}
          </h2>

          {HERO_CONTENT.bioParagraphs.map((paragraph, index) => (
            <p
              key={paragraph}
              className={`${
                index === 0 ? "mt-3.5" : "mt-5"
              } text-sm leading-[1.65] text-[#C7C0B5]`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* Soft transition edge into light editorial sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-b from-transparent to-[#FAF9F7]/10"
      />
    </section>
  );
}

export default HeroSection;
