import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About Us — Fidalgo Patisserie",
  description:
    "Since 1957, Fidalgo has been crafting extraordinary patisserie with passion, tradition, and the finest ingredients.",
};

const milestones = [
  { year: "1957", text: "Fidalgo opens its first boutique patisserie in Florence, Italy, with a passion for classic confections." },
  { year: "1979", text: "Expansion to New York City, introducing European patisserie culture to the American palate." },
  { year: "1995", text: "Launch of our signature Choco Praline line, now beloved by connoisseurs worldwide." },
  { year: "2012", text: "Fidalgo is awarded 'Best Patisserie' at the International Confectionery Awards in Paris." },
  { year: "2024", text: "We bring our handcrafted creations online — because great desserts should be just a click away." },
];

const team = [
  { name: "Marco Fidalgo", role: "Founder & Head Pâtissier", image: "/assets/images/h6-gallery-img2-768x767.jpg" },
  { name: "Isabelle Laurent", role: "Chocolatier & Creative Director", image: "/assets/images/h6-gallery-img4-768x767.jpg" },
  { name: "Sofia Romano", role: "Head of Flavour Development", image: "/assets/images/h6-gallery-img6-768x767.jpg" },
];

export default function AboutPage() {
  return (
    <div className="bg-[#1A2D1F] min-h-screen text-white">
      {/* Hero */}
      <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <Image
          src="/assets/images/h6-img1.jpg"
          alt="Fidalgo Patisserie Interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#1A2D1F]/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-xs uppercase tracking-[0.5em] text-[#bba179] mb-5">◊ Our Story ◊</p>
          <h1 className="text-5xl md:text-7xl font-normal uppercase tracking-[0.2em] text-white">
            Since 1957
          </h1>
          <p className="text-sm text-white/60 max-w-lg mt-6 leading-loose">
            Three generations of passion, craft, and the relentless pursuit of perfection in every bite.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-6">◊ Our Philosophy ◊</p>
        <h2 className="text-3xl md:text-4xl font-normal uppercase tracking-[0.2em] mb-8">
          A Sweet Luxury
        </h2>
        <p className="text-sm text-white/60 leading-[2] max-w-2xl mx-auto">
          At Fidalgo, we believe that truly exceptional patisserie is an art form. Every praline, tart, and mousse 
          we create is a testament to our unwavering commitment to quality — sourcing only the finest seasonal ingredients, 
          partnering with artisan chocolatiers, and honouring time-tested recipes passed down through generations. 
          We don&apos;t just make desserts. We craft moments of joy.
        </p>
      </section>

      {/* Divider */}
      <div className="flex items-center gap-6 max-w-5xl mx-auto px-6 mb-20">
        <div className="flex-1 h-px bg-[#8d7356]/30" />
        <span className="text-[#8d7356] text-sm">◊</span>
        <div className="flex-1 h-px bg-[#8d7356]/30" />
      </div>

      {/* Timeline */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-4">◊ Our Journey ◊</p>
          <h2 className="text-3xl font-normal uppercase tracking-[0.2em]">Milestones</h2>
        </div>
        <div className="relative">
          {/* Center line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[#8d7356]/30 -translate-x-1/2" />

          <div className="space-y-12">
            {milestones.map((m, i) => (
              <div
                key={m.year}
                className={`flex flex-col md:flex-row items-center gap-6 md:gap-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <h3 className="text-3xl font-normal text-[#bba179] mb-2">{m.year}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{m.text}</p>
                </div>
                <div className="w-4 h-4 rounded-full border-2 border-[#bba179] bg-[#1A2D1F] shrink-0 z-10" />
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Split: Image + Text */}
      <section className="flex flex-col lg:flex-row border-t border-b border-[#8d7356]/30">
        <div className="lg:w-1/2 relative h-[400px] lg:h-[600px]">
          <Image src="/assets/images/h6-img2.jpg" alt="Our kitchen" fill className="object-cover" />
        </div>
        <div className="lg:w-1/2 flex items-center justify-center p-12 md:p-20 bg-[#16261A]">
          <div className="max-w-md">
            <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-6">◊ Craftsmanship ◊</p>
            <h2 className="text-3xl font-normal uppercase tracking-[0.2em] mb-8">Made with Heart</h2>
            <p className="text-sm text-white/60 leading-[2] mb-8">
              Our kitchen is a sanctuary of precision. Each morning begins before dawn — tempering chocolate, laminating 
              dough, and setting creams — because genuine quality cannot be rushed. We employ only artisans who share 
              our obsession with the details that make all the difference.
            </p>
            <Link
              href="/Products"
              className="text-[11px] uppercase tracking-[0.3em] border border-[#bba179] text-[#bba179] px-8 py-3 hover:bg-[#bba179] hover:text-[#1A2D1F] transition-all duration-300 inline-block"
            >
              Explore Our Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-4">◊ The People ◊</p>
          <h2 className="text-3xl font-normal uppercase tracking-[0.2em]">Meet Our Team</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {team.map((member) => (
            <div key={member.name} className="group text-center">
              <div className="relative aspect-square overflow-hidden mb-6">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white mb-1">{member.name}</h3>
              <p className="text-xs text-[#bba179] uppercase tracking-[0.15em]">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#16261A] border-t border-[#8d7356]/30 py-20 text-center px-4">
        <p className="text-xs uppercase tracking-[0.4em] text-[#bba179] mb-6">◊ Indulge ◊</p>
        <h2 className="text-3xl md:text-4xl font-normal uppercase tracking-[0.2em] mb-8">
          Taste the Difference
        </h2>
        <Link
          href="/Products"
          id="about-shop-btn"
          className="inline-block text-[11px] uppercase tracking-[0.3em] border border-[#bba179] text-[#bba179] px-10 py-4 hover:bg-[#bba179] hover:text-[#1A2D1F] transition-all duration-300"
        >
          Shop Now
        </Link>
      </section>
    </div>
  );
}
