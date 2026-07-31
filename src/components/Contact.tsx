export default function Contact() {
  return (
    <section id="contact" className="section-ambient section-ambient-contact px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="component-light-contact mx-auto w-full max-w-6xl">
        <div className="panel-glass panel-glass-elevated rounded-[2rem] p-6 sm:p-8 lg:p-10">
        <h2 className="section-title text-3xl font-semibold tracking-tight sm:text-4xl">
          Let&apos;s create something.
        </h2>
        <p className="section-lead mt-4 max-w-3xl text-sm leading-relaxed sm:text-base">
          Available for social media design, portfolio websites, and future iOS
          collaborations.
        </p>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <a
            href="mailto:yagmur@ramteknoloji.com"
            className="premium-card premium-card--calm rounded-[1.35rem] px-4 py-3 text-sm text-[#f8f8ff]"
          >
            Email: yagmur@ramteknoloji.com
          </a>
          <a
            href="https://instagram.com/yagmustudio"
            target="_blank"
            rel="noreferrer"
            className="premium-card premium-card--calm rounded-[1.35rem] px-4 py-3 text-sm text-[#f8f8ff]"
          >
            Instagram
          </a>
          <a
            href="https://www.linkedin.com/in/yagmurgokaydinoglu34/"
            target="_blank"
            rel="noreferrer"
            className="premium-card premium-card--calm rounded-[1.35rem] px-4 py-3 text-sm text-[#f8f8ff]"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/yagmustudio"
            target="_blank"
            rel="noreferrer"
            className="premium-card premium-card--calm rounded-[1.35rem] px-4 py-3 text-sm text-[#f8f8ff]"
          >
            GitHub
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}
