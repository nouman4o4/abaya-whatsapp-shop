import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Products from '@/components/Products'
import Categories from '@/components/Categories'
import WhyUs from '@/components/WhyUs'
import Testimonials from '@/components/Testimonials'
import About from '@/components/About'
import FAQ from '@/components/FAQ'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'
import StickyWA from '@/components/StickyWA'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Products />
      <Categories />
      <WhyUs />
      <Testimonials />
      <About />
      <FAQ />
      <CTA />
      <Footer />
      <StickyWA />
    </main>
  )
}
