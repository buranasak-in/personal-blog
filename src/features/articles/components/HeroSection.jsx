import { DEFAULT_AUTHOR_AVATAR } from "@/features/articles/constants/articles";

const HERO_CONTENT = {
  headingLines: ["Stay Informed,", "Stay Inspired"],
  leadLines: [
    "Discover a World of Knowledge at Your",
    "Fingertips. Your Daily Dose of Inspiration",
    "and Information.",
  ],
  authorImage: DEFAULT_AUTHOR_AVATAR,
  authorAlt: "Author with a cat outdoors",
  authorLabel: "-Author",
  authorName: "Shine In.",
  bioParagraphs: [
    "I am a pet enthusiast and freelance writer who specializes in animal behavior and care. With a deep love for cats, I enjoy sharing insights on feline companionship and wellness.",
    "When I’m not writing, I spend time volunteering at my local animal shelter, helping cats find loving homes.",
  ],
};

export function HeroSection() {
  return (
    <section className="flex min-h-[calc(100vh-56px)] items-center px-6 py-12">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-[1fr_318px_1fr]">
        <div className="text-center md:text-right">
          <h1 className="text-4xl font-bold leading-[1.18] text-[#292621] md:text-[42px]">
            {HERO_CONTENT.headingLines[0]}
            <br />
            {HERO_CONTENT.headingLines[1]}
          </h1>

          <p className="mt-6 text-sm leading-5 text-[#77716b]">
            {HERO_CONTENT.leadLines[0]}
            <br className="hidden md:block" />
            {HERO_CONTENT.leadLines[1]}
            <br className="hidden md:block" />
            {HERO_CONTENT.leadLines[2]}
          </p>
        </div>

        <div className="mx-auto aspect-4/5 w-full max-w-xs overflow-hidden rounded-xl md:h-109 md:w-79.5 md:max-w-none">
          <img
            src={HERO_CONTENT.authorImage}
            alt={HERO_CONTENT.authorAlt}
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="mx-auto max-w-sm text-left md:mx-0">
          <span className="text-xs text-[#77716b]">
            {HERO_CONTENT.authorLabel}
          </span>

          <h2 className="mt-1 text-xl font-semibold text-[#45403a]">
            {HERO_CONTENT.authorName}
          </h2>

          {HERO_CONTENT.bioParagraphs.map((paragraph, index) => (
            <p
              key={paragraph}
              className={`${index === 0 ? "mt-3" : "mt-5"} text-sm leading-[1.4] text-[#77716b]`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
