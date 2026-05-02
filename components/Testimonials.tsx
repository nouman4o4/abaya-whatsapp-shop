const reviews = [
  {
    name: 'Ayesha Malik',
    city: 'Lahore',
    rating: 5,
    text: 'The Classic Black Abaya is absolutely gorgeous. The fabric is so light and breathable — perfect for daily wear. Delivery was super fast too!',
    initials: 'AM',
  },
  {
    name: 'Fatima Noor',
    city: 'Karachi',
    rating: 5,
    text: 'Ordered the Embroidered Abaya for Eid and received so many compliments. The quality exceeded my expectations. Will definitely order again!',
    initials: 'FN',
  },
  {
    name: 'Zainab Hussain',
    city: 'Islamabad',
    rating: 5,
    text: 'I love how easy it is to order on WhatsApp. No fuss, no complicated checkout. My order arrived in 4 days. Highly recommend!',
    initials: 'ZH',
  },
  {
    name: 'Sana Rashid',
    city: 'Rawalpindi',
    rating: 5,
    text: 'Noor Al Haya has the best abayas I\'ve ever worn. The stitching is flawless and the sizing guide on WhatsApp was so helpful. 10/10!',
    initials: 'SR',
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 md:py-24 bg-[#F0EBE5]">
      <div className="max-w-7xl mx-auto px-5 md:px-10">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-8 h-px bg-brand-black" />
            <span className="font-body text-[11px] tracking-[0.35em] uppercase text-brand-muted">
              Reviews
            </span>
            <div className="w-8 h-px bg-brand-black" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-brand-black">
            What Our Customers Say
          </h2>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`bg-white p-6 md:p-7 flex flex-col gap-4 ${i === 0 ? 'md:col-span-1' : ''}`}
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <span key={j} className="text-brand-darkbeige text-sm">★</span>
                ))}
              </div>

              {/* Quote mark */}
              <p className="font-display text-5xl leading-none text-brand-beige select-none">"</p>

              {/* Text */}
              <p className="font-body text-[13px] text-brand-muted leading-relaxed font-light flex-1 -mt-4">
                {review.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-3 border-t border-brand-beige/50">
                <div className="w-9 h-9 rounded-full bg-brand-charcoal flex items-center justify-center text-white font-body text-[11px] font-medium">
                  {review.initials}
                </div>
                <div>
                  <p className="font-body text-[13px] font-medium text-brand-black">{review.name}</p>
                  <p className="font-body text-[11px] text-brand-muted">{review.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
