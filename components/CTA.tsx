import Image from "next/image"

const WA_NUMBER = "923001234567"

export default function CTA() {
  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi, I want to place an order. Please share your latest collection.")}`

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-brand-charcoal">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1760426743701-4f1c4e928811?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTI2fHxoaWphYiUyMGFiYXlhJTIwd29tZW58ZW58MHx8MHx8fDA%3D"
        alt="Abaya background"
        fill
        className="object-cover object-center opacity-20"
      />

      {/* Decorative elements */}
      <div className="absolute top-8 left-8 w-20 h-20 border border-white/10 hidden md:block" />
      <div className="absolute bottom-8 right-8 w-32 h-32 border border-white/10 hidden md:block" />

      <div className="relative z-10 max-w-3xl mx-auto px-5 md:px-10 text-center flex flex-col items-center gap-7">
        {/* Eyebrow */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-px bg-brand-beige/50" />
          <span className="font-body text-[11px] tracking-[0.35em] uppercase text-brand-darkbeige">
            Limited Stock
          </span>
          <div className="w-8 h-px bg-brand-beige/50" />
        </div>

        {/* Headline */}
        <h2 className="font-display text-4xl md:text-6xl font-light text-white leading-tight">
          Ready to Elevate
          <br />
          <em className="not-italic text-brand-beige">Your Style?</em>
        </h2>

        <p className="font-body text-[15px] text-white/60 leading-relaxed max-w-sm font-light">
          Join over 2,000 women who trust Noor Al Haya for their modest fashion.
          One tap is all it takes.
        </p>

        {/* CTA Button */}
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 font-body text-[14px] tracking-[0.2em] uppercase font-medium hover:bg-[#1ebe5d] active:scale-95 transition-all duration-200 shadow-lg shadow-green-900/30"
        >
          <WhatsAppIcon size={20} />
          Order Now on WhatsApp
        </a>

        <p className="font-body text-[11px] text-white/40 tracking-wider">
          Cash on Delivery • All Pakistan • No Registration Required
        </p>
      </div>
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
