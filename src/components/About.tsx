import Link from "next/link";

const focusAreas = [
  { label: "iOS Development", href: "/work/apps" },
  { label: "Web Design", href: "/work/web" },
  { label: "Social Media Design", href: "/work/social" },
];

export default function About() {
  return (
    <section id="about" className="section-ambient section-ambient-about px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="panel-glass rounded-[2rem] p-6 sm:p-8 lg:p-10">
          <h2 className="section-title text-3xl font-semibold tracking-tight sm:text-4xl">
            About
          </h2>
          <p className="body-copy mt-5 space-y-4 max-w-4xl text-sm leading-relaxed sm:text-base">
          I’m Yağmur Gökaydınoğlu, a final-year Software Engineering student at Istanbul Okan University, 
focused on building digital experiences that combine technology and design.</p>

<p className="body-copy mt-5 space-y-4">My interests include iOS development, backend systems, web interfaces, and brand-oriented visual content. 

  Alongside creating social media designs for corporate clients, I also completed a backend development 
  internship at VakıfBank Headquarters, where I gained experience in enterprise software environments 
  and collaborative product development. In summer 2026, I completed an iOS Developer internship 
  at Ziraat Teknoloji.</p>

<p className="body-copy mt-5 space-y-4">I enjoy blending logic with visual storytelling — creating products that are both functional and aesthetically refined.</p>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="block h-full cursor-pointer rounded-[1.5rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6a4080]/60"
              >
                <article className="premium-card premium-card--calm group h-full rounded-[1.5rem] p-5">
                  <p className="text-sm font-medium text-[#ffc1f0]">{category.label}</p>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
