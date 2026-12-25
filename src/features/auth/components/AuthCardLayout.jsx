export function AuthCardLayout({
  title,
  eyebrow = "L’Essence Journal",
  children,
}) {
  return (
    <section className="relative flex min-h-[calc(100vh-14rem)] items-center justify-center overflow-hidden bg-linear-to-b from-[#F6F2E9] via-[#EDE5D6] to-[#E4D9C6] px-4 py-14 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(198,168,124,0.16),transparent_60%)]"
      />

      <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-[#C6A87C]/35 bg-[#F4F1EA] px-6 py-12 shadow-[0_24px_60px_rgba(20,19,17,0.08)] sm:px-16 sm:py-14">
        <div className="border-b border-[#C6A87C]/35 pb-6 text-center">
          {eyebrow && (
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="font-editorial mt-2 text-3xl font-medium tracking-tight text-[#141311] sm:text-4xl">
            {title}
          </h1>
        </div>

        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export default AuthCardLayout;
