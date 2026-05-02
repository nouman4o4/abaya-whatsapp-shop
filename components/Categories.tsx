"use client"

import Image from "next/image"

const categories = [
  {
    name: "Abayas",
    count: "40+ styles",
    image:
      "https://images.unsplash.com/photo-1762605135376-ae5af70a5628?q=80&w=719&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    desc: "From classic to contemporary",
  },
  {
    name: "Hijabs",
    count: "20+ styles",
    image:
      "https://plus.unsplash.com/premium_photo-1776029366291-c0ff86db1400?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDl8fGhpamFiJTIwYWJheWElMjB3b21lbnxlbnwwfHwwfHx8MA%3D%3D",
    desc: "Premium chiffon & silk blends",
  },
  {
    name: "New Arrivals",
    count: "This week",
    image:
      "https://images.unsplash.com/photo-1736342182213-6c037467cb38?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aGlqYWIlMjBhYmF5YXxlbnwwfHwwfHx8MA%3D%3D",
    desc: "Fresh drops every week",
  },
]

export default function Categories() {
  return (
    <section className="py-20 md:py-24 bg-brand-charcoal">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-8 h-px bg-brand-beige/50" />
            <span className="font-body text-[11px] tracking-[0.35em] uppercase text-brand-darkbeige">
              Browse By
            </span>
            <div className="w-8 h-px bg-brand-beige/50" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-white">
            Shop Categories
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="relative overflow-hidden group cursor-pointer"
              style={{ aspectRatio: "4/5" }}
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="font-body text-[11px] tracking-[0.3em] uppercase text-brand-beige mb-1.5">
                  {cat.count}
                </p>
                <h3 className="font-display text-3xl font-light text-white mb-1">
                  {cat.name}
                </h3>
                <p className="font-body text-[13px] text-white/60 font-light mb-4">
                  {cat.desc}
                </p>
                <button
                  onClick={() =>
                    document
                      .getElementById("products")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="flex items-center gap-2 text-white border-b border-white/40 pb-0.5 text-[12px] tracking-[0.2em] uppercase font-body group-hover:border-white transition-colors"
                >
                  Explore
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
