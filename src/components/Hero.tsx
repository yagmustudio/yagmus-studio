export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_16px_48px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
        <div className="relative pt-10">
        <p className="mb-4 text-sm font-medium tracking-[0.35em] text-[#b8a0c4]/90">
  YAGMUS STUDIO
</p>

          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.02] tracking-tight text-[#f8f8ff] sm:text-5xl lg:text-6xl">
            logic in code, magic in design
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#f8f8ff]/76 sm:text-lg">
            Software Engineering student focused on iOS, Web, and social media content design.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full border border-[#6a4080]/70 bg-[#4f2d5c] px-6 py-3 text-sm font-medium text-[#f8f8ff] transition hover:-translate-y-0.5 hover:bg-[#5a3468] hover:shadow-[0_0_24px_rgba(60,35,75,0.35)]"
            >
              View Work
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-medium text-[#f8f8ff] transition hover:-translate-y-0.5 hover:border-[#b8a0c4]/50 hover:bg-white/[0.09]"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="relative hidden min-h-[320px] lg:block">
          <div className="absolute right-8 top-4 h-44 w-64 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#b8a0c4]/80">iOS</p>
            <div className="mt-6 h-2 w-28 rounded-full bg-white/15" />
            <div className="mt-3 h-2 w-40 rounded-full bg-[#5c3470]/40" />
            <div className="mt-3 h-2 w-24 rounded-full bg-white/10" />
          </div>

          <div className="absolute left-4 top-24 h-48 w-72 rounded-[1.5rem] border border-white/10 bg-black/25 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#f8f8ff]/60">Social Media</p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="h-20 rounded-2xl bg-[#5c3470]/30" />
              <div className="h-20 rounded-2xl bg-white/[0.08]" />
              <div className="h-20 rounded-2xl bg-[#4a2848]/35" />
            </div>
          </div>

          <div className="absolute bottom-6 right-2 h-32 w-56 rounded-[1.5rem] border border-[#6a4080]/25 bg-[#4f2d5c]/15 p-5 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#b8a0c4]/80">Web</p>
            <div className="mt-5 h-16 rounded-2xl border border-white/10 bg-white/[0.04]" />
          </div>
        </div>
      </div>
    </section>
  );
}
