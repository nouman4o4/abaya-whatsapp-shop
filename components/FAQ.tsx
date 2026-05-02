'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'How long does delivery take?',
    a: 'We deliver across Pakistan within 3–5 business days. Major cities like Lahore, Karachi, and Islamabad usually receive orders in 2–3 days. You will receive a tracking update via WhatsApp.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept Cash on Delivery (COD) across all of Pakistan. No online payment required — simply pay when your order arrives at your door.',
  },
  {
    q: 'What is your exchange or return policy?',
    a: "We offer a 7-day exchange policy for sizing issues. If the product has a manufacturing defect or doesn't match the description, we'll replace it free of charge. Contact us on WhatsApp with photos within 7 days of receiving your order.",
  },
  {
    q: 'How do I know which size to order?',
    a: "Message us on WhatsApp with your height and measurements and our team will recommend the perfect size. We offer sizes from S to 3XL and can also do custom stitching on request.",
  },
  {
    q: 'Can I order a custom or personalized abaya?',
    a: "Yes! We offer custom stitching and personalization options. Share your requirements on WhatsApp — fabric choice, embroidery style, length — and we'll create something just for you.",
  },
  {
    q: 'How do I place an order?',
    a: "Simply tap any \"Order on WhatsApp\" button on our website. A pre-filled message will open in WhatsApp with the product name included. Confirm your size and address, and we'll process your order right away.",
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="py-20 md:py-24 bg-brand-cream">
      <div className="max-w-3xl mx-auto px-5 md:px-10">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-8 h-px bg-brand-black" />
            <span className="font-body text-[11px] tracking-[0.35em] uppercase text-brand-muted">
              FAQ
            </span>
            <div className="w-8 h-px bg-brand-black" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-brand-black">
            Frequently Asked
          </h2>
        </div>

        {/* Accordion */}
        <div className="flex flex-col divide-y divide-brand-beige/50">
          {faqs.map((faq, i) => (
            <div key={i} className="py-5">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 text-left group"
              >
                <span className="font-body text-[15px] font-light text-brand-black group-hover:text-brand-charcoal transition-colors">
                  {faq.q}
                </span>
                <span
                  className={`flex-shrink-0 w-6 h-6 border border-brand-beige flex items-center justify-center transition-all duration-300 ${
                    open === i ? 'bg-brand-black border-brand-black text-white rotate-45' : 'text-brand-muted'
                  }`}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                    <rect x="4.5" y="0" width="1" height="10" />
                    <rect x="0" y="4.5" width="10" height="1" />
                  </svg>
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-350 ease-in-out ${
                  open === i ? 'max-h-48 pt-3' : 'max-h-0'
                }`}
              >
                <p className="font-body text-[13px] text-brand-muted leading-relaxed font-light pr-8">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
