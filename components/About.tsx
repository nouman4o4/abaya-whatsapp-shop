import Image from "next/image"

export default function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-brand-cream overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 grid md:grid-cols-2 gap-14 md:gap-20 items-center">
        {/* Image side */}
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1740597533612-4312b876ad06?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTh8fGhpamFiJTIwYWJheWElMjB3b21lbnxlbnwwfHwwfHx8MA%3D%3D"
              alt="About Noor Al Haya"
              fill
              className="object-cover object-top"
            />
          </div>
          {/* Accent box */}
          <div className="absolute -bottom-6 -right-4 md:-right-8 bg-brand-charcoal text-white p-6 md:p-8 max-w-[200px]">
            <p className="font-display text-4xl font-light text-brand-beige">
              5+
            </p>
            <p className="font-body text-[11px] tracking-[0.2em] uppercase text-white/70 mt-1">
              Years of Crafting Modesty
            </p>
          </div>
          {/* Decorative line */}
          <div className="absolute -top-6 -left-4 w-20 h-20 border border-brand-beige hidden md:block" />
        </div>

        {/* Text side */}
        <div className="flex flex-col gap-6 md:gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-brand-black" />
              <span className="font-body text-[11px] tracking-[0.35em] uppercase text-brand-muted">
                Our Story
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-light text-brand-black leading-tight">
              Born from a love
              <br />
              <em className="not-italic text-brand-muted">of modest beauty.</em>
            </h2>
          </div>

          <div className="flex flex-col gap-4 font-body text-[14px] text-brand-muted leading-relaxed font-light">
            <p>
              Noor Al Haya was born from a simple belief — that modest fashion
              should never compromise on elegance. Founded in the heart of
              Pakistan, we set out to create abayas that honor tradition while
              embracing the modern woman's lifestyle.
            </p>
            <p>
              Every piece in our collection is thoughtfully designed and crafted
              with premium fabrics that feel as beautiful as they look. We
              believe a woman wearing an abaya should feel effortlessly
              confident — at home, at work, or at any occasion.
            </p>
            <p>
              Our commitment is simple: quality you can feel, service you can
              trust, and style that speaks for itself.
            </p>
          </div>

          {/* Values */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-brand-beige/50">
            {[
              { label: "Handcrafted", sub: "Quality" },
              { label: "Pakistan-wide", sub: "Delivery" },
              { label: "Cash on", sub: "Delivery" },
            ].map(({ label, sub }) => (
              <div key={label}>
                <p className="font-display text-lg font-light text-brand-black">
                  {label}
                </p>
                <p className="font-body text-[11px] text-brand-muted uppercase tracking-wider">
                  {sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
