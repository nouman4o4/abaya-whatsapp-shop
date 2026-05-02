"use client"

import Image from "next/image"

const WA_NUMBER = "923001234567"

const products = [
  {
    id: 1,
    name: "Classic Black Abaya",
    price: 4500,
    badge: "Best Seller",
    badgeColor: "bg-brand-black text-white",
    image:
      "https://plus.unsplash.com/premium_photo-1776029366291-c0ff86db1400?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDl8fGhpamFiJTIwYWJheWElMjB3b21lbnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 2,
    name: "Open Front Abaya",
    price: 5200,
    badge: "New",
    badgeColor: "bg-brand-darkbeige text-white",
    image:
      "https://images.unsplash.com/photo-1728487235101-664d87965931?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGhpamFiJTIwYWJheWElMjB3b21lbnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 3,
    name: "Embroidered Abaya",
    price: 6500,
    badge: "Trending",
    badgeColor: "bg-brand-charcoal text-white",
    image:
      "https://images.unsplash.com/photo-1752794674052-069684e86569?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzB8fGhpamFiJTIwYWJheWElMjB3b21lbnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 4,
    name: "Daily Wear Abaya",
    price: 3800,
    badge: "Value Pick",
    badgeColor: "bg-brand-beige text-brand-charcoal",
    image:
      "https://images.unsplash.com/photo-1622187569582-dba993ba22cb?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODR8fGhpamFiJTIwYWJheWElMjB3b21lbnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 5,
    name: "Linen Blend Abaya",
    price: 5800,
    badge: "New",
    badgeColor: "bg-brand-darkbeige text-white",
    image:
      "https://plus.unsplash.com/premium_photo-1669366530600-92e4f898ebaf?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODl8fGhpamFiJTIwYWJheWElMjB3b21lbnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 6,
    name: "Silk Occasion Abaya",
    price: 8500,
    badge: "Premium",
    badgeColor: "bg-brand-black text-brand-beige",
    image:
      "https://images.unsplash.com/photo-1757899524697-37dddefd8e75?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTMxfHxoaWphYiUyMGFiYXlhJTIwd29tZW58ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 7,
    name: "Cape Style Abaya",
    price: 6200,
    badge: "Best Seller",
    badgeColor: "bg-brand-black text-white",
    image:
      "https://plus.unsplash.com/premium_photo-1776148074167-2dad4a28640f?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjAxfHxoaWphYiUyMGFiYXlhJTIwd29tZW58ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 8,
    name: "Pearl Button Abaya",
    price: 5500,
    badge: "Eid Special",
    badgeColor: "bg-brand-charcoal text-brand-beige",
    image:
      "https://images.unsplash.com/photo-1682811942487-b47eb066897b?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjM4fHxoaWphYiUyMGFiYXlhJTIwd29tZW58ZW58MHx8MHx8fDA%3D",
  },
]

export default function Products() {
  const buildWaLink = (productName: string) => {
    const msg = `Hi, I want to order ${productName} (Size M). Please share details and confirm availability.`
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`
  }

  return (
    <section id="products" className="py-20 md:py-28 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-px bg-brand-black" />
              <span className="font-body text-[11px] tracking-[0.35em] uppercase text-brand-muted">
                Our Collection
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-light text-brand-black leading-tight">
              Featured Pieces
            </h2>
          </div>
          <p className="font-body text-[14px] text-brand-muted max-w-xs font-light leading-relaxed">
            Each abaya is crafted with premium fabric for lasting comfort and
            style.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card group flex flex-col bg-white overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-brand-beige/20">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="product-img object-cover object-top transition-transform duration-500"
                />
                {/* Badge */}
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-body font-medium tracking-[0.15em] uppercase ${product.badgeColor}`}
                >
                  {product.badge}
                </span>
              </div>

              {/* Info */}
              <div className="flex flex-col flex-1 p-3.5 md:p-4">
                <h3 className="font-display text-base md:text-lg font-light text-brand-black leading-tight mb-1">
                  {product.name}
                </h3>
                <p className="font-body text-[13px] text-brand-muted mb-3">
                  Rs. {product.price.toLocaleString()}
                </p>

                <a
                  href={buildWaLink(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center justify-center gap-1.5 bg-brand-black text-white py-2.5 text-[11px] tracking-[0.18em] uppercase font-body font-medium hover:bg-brand-charcoal active:scale-95 transition-all duration-200 group-hover:gap-2.5"
                >
                  <WhatsAppIcon size={12} />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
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
