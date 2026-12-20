
export function HeroSection() {
  return (
    <section className="min-h-[calc(100vh-56px)] flex items-center px-6 py-12">

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-[1fr_318px_1fr] gap-10 items-center">

        {/* Left Content */}
        <div className="text-center md:text-right">
          <h1 className="text-4xl md:text-[42px] font-bold leading-[1.18] text-[#292621]">
            Stay Informed,
            <br />
            Stay Inspired
          </h1>

          <p className="mt-6 text-sm leading-5 text-[#77716b]">
            Discover a World of Knowledge at Your
            <br className="hidden md:block" />
            Fingertips. Your Daily Dose of Inspiration
            <br className="hidden md:block" />
            and Information.
          </p>
        </div>

        {/* Center Image */}
        <div className="aspect-4/5 w-full max-w-xs mx-auto md:max-w-none md:w-79.5 md:h-109 overflow-hidden rounded-xl">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSoh3gTvN9fK1F5oxk-cMol0lM7AsJ6TBIISbWjq0DH3OE3ugTEyuMXb0&s=10"
            alt="Author with a cat outdoors"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Right Content */}
        <div className="max-w-sm mx-auto md:mx-0 text-left">

          <span className="text-xs text-[#77716b]">
            -Author
          </span>

          <h2 className="mt-1 text-xl font-semibold text-[#45403a]">
            Shine In.
          </h2>

          <p className="mt-3 text-sm leading-[1.4] text-[#77716b]">
            I am a pet enthusiast and freelance writer
            who specializes in animal behavior and
            care. With a deep love for cats, I enjoy
            sharing insights on feline companionship
            and wellness.
          </p>

          <p className="mt-5 text-sm leading-[1.4] text-[#77716b]">
            When I’m not writing, I spend time
            volunteering at my local animal shelter,
            helping cats find loving homes.
          </p>

        </div>

      </div>

    </section>
  );
}