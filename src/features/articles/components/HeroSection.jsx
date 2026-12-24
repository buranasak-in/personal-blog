import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DEFAULT_AUTHOR_AVATAR } from "@/features/articles/constants/articles";

const HERO_GALLERY = [
  {
    id: "editorial-01",
    label: "Issue 01 · Study",
    image: DEFAULT_AUTHOR_AVATAR,
    alt: "Author with a cat outdoors",
    caption: "Shine In. — Feline behavior & quiet companionship",
  },
  {
    id: "editorial-02",
    label: "Issue 02 · Sanctuary",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=80",
    alt: "Warm sunlit cat portrait",
    caption: "Gentle routines that ground everyday living",
  },
  {
    id: "editorial-03",
    label: "Issue 03 · Atelier",
    image:
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=1200&q=80",
    alt: "Editorial cat resting in soft light",
    caption: "Notes from local shelters & mindful care",
  },
];

const HERO_CONTENT = {
  headingLines: ["MODERN DESIGNS.", "STAY INFORMED.", "STAY INSPIRED."],
  description:
    "Curated essays on mindful living, feline companionship, and quiet editorial craft — designed to feel timeless rather than fleeting.",
};

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = HERO_GALLERY[activeIndex] ?? HERO_GALLERY[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? HERO_GALLERY.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === HERO_GALLERY.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#141311] text-[#F4F1EA]">
      {/* Full-bleed subtle warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(198,168,124,0.14),transparent_62%)]"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-56px)] max-w-6xl items-center px-4 py-12 sm:px-8 lg:py-16">
        <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-[1.08fr_0.92fr] md:gap-0">
          {/* Left column: Headline + Description */}
          <div className="z-20 flex flex-col gap-7 md:pr-4">
            <div>
              <p className="mb-3 text-[11px] font-medium tracking-[0.24em] text-[#C6A87C] uppercase">
                L’Essence Journal · Featured
              </p>

              <h1 className="font-editorial text-4xl leading-[1.06] font-medium tracking-tight text-[#F4F1EA] sm:text-5xl lg:text-[54px]">
                {HERO_CONTENT.headingLines.map((line, i) => (
                  <span
                    key={line}
                    className={`block ${i === 2 ? "italic text-[#EAE3D5]" : ""}`}
                  >
                    {line}
                  </span>
                ))}
              </h1>
            </div>

            {/* Desktop: Overlapping 3-thumbnail stack + controls */}
            <div className="hidden flex-col gap-3.5 md:flex">
              <div className="relative w-fit rounded-2xl border border-[#C6A87C]/35 bg-[#1B1916]/90 p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md md:translate-x-10 lg:translate-x-16">
                <div className="flex items-center gap-2.5">
                  {HERO_GALLERY.map((item, index) => {
                    const isSelected = index === activeIndex;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Preview ${item.label}`}
                        aria-pressed={isSelected}
                        className={`group relative h-22 w-22 cursor-pointer overflow-hidden rounded-xl transition-all duration-300 lg:h-24 lg:w-24 ${
                          isSelected
                            ? "-translate-y-1.5 scale-105 ring-2 ring-[#C6A87C] ring-offset-2 ring-offset-[#141311]"
                            : "opacity-65 hover:-translate-y-0.5 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.alt}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous featured image"
                  className="flex h-9 w-12 cursor-pointer items-center justify-center rounded-full border border-[#C6A87C]/35 bg-white/5 text-[#F4F1EA] transition-colors hover:border-[#C6A87C] hover:bg-[#C6A87C] hover:text-[#141311] active:scale-95"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next featured image"
                  className="flex h-9 w-12 cursor-pointer items-center justify-center rounded-full border border-[#C6A87C]/35 bg-white/5 text-[#F4F1EA] transition-colors hover:border-[#C6A87C] hover:bg-[#C6A87C] hover:text-[#141311] active:scale-95"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <span className="ml-2 text-[11px] tracking-[0.18em] text-[#A59E93] uppercase">
                  0{activeIndex + 1} / 0{HERO_GALLERY.length}
                </span>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#C7C0B5]">
              {HERO_CONTENT.description}
            </p>
          </div>

          {/* Right column: Layered large editorial image */}
          <div className="relative z-10">
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl border border-[#C6A87C]/25 bg-[#1D1B18] shadow-[0_30px_80px_rgba(0,0,0,0.6)] md:aspect-[4/4.7]">
              <img
                key={activeItem.id}
                src={activeItem.image}
                alt={activeItem.alt}
                className="h-full w-full object-cover object-top transition-all duration-500"
              />

              {/* Edge blend so it melts into full-bleed dark hero */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-[#141311]/55 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-r from-[#141311]/95 via-[#141311]/40 to-transparent p-5 pt-16 sm:p-7">
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#C6A87C] uppercase">
                  {activeItem.label}
                </p>
                <p className="font-editorial mt-1 text-xl text-[#F4F1EA] sm:text-2xl">
                  {activeItem.caption}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile: 3 thumbnails + controls below main photo */}
          <div className="flex flex-col gap-3 md:hidden">
            <div className="grid grid-cols-3 gap-2.5 rounded-2xl border border-[#C6A87C]/30 bg-[#1B1916] p-2">
              {HERO_GALLERY.map((item, index) => {
                const isSelected = index === activeIndex;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Preview ${item.label}`}
                    aria-pressed={isSelected}
                    className={`relative aspect-square overflow-hidden rounded-xl transition-all ${
                      isSelected
                        ? "ring-2 ring-[#C6A87C]"
                        : "opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous featured image"
                className="flex h-9 w-12 cursor-pointer items-center justify-center rounded-full border border-[#C6A87C]/35 bg-white/5 text-[#F4F1EA]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next featured image"
                className="flex h-9 w-12 cursor-pointer items-center justify-center rounded-full border border-[#C6A87C]/35 bg-white/5 text-[#F4F1EA]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="ml-2 text-[11px] tracking-[0.18em] text-[#A59E93] uppercase">
                0{activeIndex + 1} / 0{HERO_GALLERY.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
