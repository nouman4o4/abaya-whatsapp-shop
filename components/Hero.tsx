"use client"

import Image from "next/image"

const WA_NUMBER = "923001234567"

export default function Hero() {
  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi, I want to explore your abaya collection. Please share details.")}`

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-brand-cream pt-16"
    >
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-beige/20 -skew-x-3 origin-top-right hidden md:block" />
      <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-brand-beige/30 -translate-x-1/2 translate-y-1/2 hidden md:block" />

      <div className="max-w-7xl mx-auto px-5 md:px-10 w-full grid md:grid-cols-2 gap-12 md:gap-6 items-center py-16 md:py-24">
        {/* Left: Text */}
        <div className="relative z-10 flex flex-col gap-6 md:gap-8">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-brand-black" />
            <span className="font-body text-[11px] tracking-[0.35em] uppercase text-brand-muted">
              Premium Modest Fashion
            </span>
          </div>

          {/* Headline */}
          <div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-light leading-[1.08] text-brand-black">
              Elegance
              <br />
              <em className="not-italic font-light text-brand-muted">
                in every
              </em>
              <br />
              thread.
            </h1>
          </div>

          {/* Sub */}
          <p className="font-body text-[15px] md:text-base text-brand-muted leading-relaxed max-w-sm font-light">
            Handcrafted abayas for the modern woman — where grace meets everyday
            comfort. Delivered across Pakistan.
          </p>

          {/* Stats row */}
          <div className="flex items-center gap-8 border-y border-brand-beige/60 py-5">
            {[
              { num: "2000+", label: "Happy Customers" },
              { num: "50+", label: "Designs" },
              { num: "4.9★", label: "Rating" },
            ].map(({ num, label }) => (
              <div key={label}>
                <p className="font-display text-2xl font-light">{num}</p>
                <p className="font-body text-[11px] tracking-[0.1em] text-brand-muted uppercase mt-0.5">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-brand-black text-white px-7 py-4 font-body text-[13px] tracking-[0.2em] uppercase font-medium hover:bg-brand-charcoal active:scale-95 transition-all duration-200"
            >
              <WhatsAppIcon size={16} />
              Order on WhatsApp
            </a>
            <button
              onClick={() =>
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center justify-center gap-2 border border-brand-black text-brand-black px-7 py-4 font-body text-[13px] tracking-[0.2em] uppercase font-medium hover:bg-brand-black hover:text-white transition-all duration-200"
            >
              View Collection
              <span className="text-lg leading-none">→</span>
            </button>
          </div>
        </div>

        {/* Right: Image mosaic */}
        <div className="relative h-[480px] md:h-[620px]">
          {/* Main image */}
          <div className="absolute right-0 top-0 w-[75%] h-[85%] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1728485306371-372ac855cf96?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fGhpamFiJTIwYWJheWElMjB3b21lbnxlbnwwfHwwfHx8MA%3D%3D"
              alt="Elegant abaya model"
              fill
              className="object-cover object-top"
              priority
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brand-cream/20" />
          </div>

          {/* Small accent image */}
          <div className="absolute left-0 bottom-0 w-[42%] h-[55%] overflow-hidden border-4 border-brand-cream shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1591259180237-01583d0c5e66?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDZ8fGhpamFiJTIwYWJheWElMjB3b21lbnxlbnwwfHwwfHx8MA%3D%3D"
              alt="Abaya detail"
              fill
              className="object-cover object-center"
            />
          </div>

          {/* Floating badge */}
          <div className="absolute top-6 left-4 bg-brand-black text-white px-4 py-3 shadow-lg animate-float">
            <p className="font-body text-[10px] tracking-[0.25em] uppercase text-brand-beige mb-0.5">
              New Collection
            </p>
            <p className="font-display text-lg font-light">Eid 2025</p>
          </div>

          {/* Decorative circle */}
          <div className="absolute bottom-[46%] right-[22%] w-14 h-14 rounded-full border border-brand-beige hidden md:flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-brand-darkbeige" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-brand-muted">
        <span className="font-body text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <div className="w-px h-8 bg-brand-beige relative overflow-hidden">
          <div
            className="absolute inset-0 bg-brand-muted animate-[scrollLine_1.5s_ease_infinite]"
            style={{ animation: "scrollLine 1.8s ease infinite" }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes scrollLine {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(200%);
          }
        }
      `}</style>
    </section>
  )
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
