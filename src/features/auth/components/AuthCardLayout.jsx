export function AuthCardLayout({ title, children }) {
  return (
    <section className="flex min-h-[calc(100vh-14rem)] items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full max-w-2xl rounded-2xl bg-[#EFEEEC] px-6 py-12 sm:px-16 sm:py-14">
        <h1 className="text-center text-3xl font-bold tracking-tight text-[#26231E] sm:text-4xl">
          {title}
        </h1>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export default AuthCardLayout;
