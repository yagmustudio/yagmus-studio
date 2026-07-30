import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import WorkCategories from "@/components/WorkCategories";

export default function Home() {
  return (
    <div className="home-page relative min-h-screen">
      <Navbar />
      <main className="home-main relative">
        <Hero />

        <section
          id="work"
          className="relative px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16"
        >
          <div className="relative z-10 mx-auto w-full max-w-6xl">
            <div className="mb-10">
              <h2 className="text-3xl font-semibold tracking-tight text-[#f8f8ff] sm:text-4xl">
                Work
              </h2>
              <p className="mt-4 max-w-3xl text-sm text-[#f8f8ff]/75 sm:text-base">
                Social Media Works is currently the strongest focus, while iOS and web projects
                are actively being built.
              </p>
            </div>

            <WorkCategories />
          </div>
        </section>

        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
