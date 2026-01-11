import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import HeroSpline from "@/components/sections/hero-spline"
import { ScrollReveal, FadeIn } from "@/components/animation/scroll-reveal"
import { Testimonials } from "@/components/sections/testimonials"
import { LogoTicker } from "@/components/sections/logo-ticker"
import {
  CodeXml,
  Smartphone,
  Globe,
  Shield,
  Cloud,
  Workflow,
  ArrowRight,
  CheckCircle
} from "lucide-react"
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900">
      <Header />

      <main className="flex-1 pt-20">
        {/* Full Screen 3D Hero */}
        <HeroSpline />

        {/* LOGO TICKER - Trusted By */}
        <LogoTicker />

        {/* SERVICES SECTION */}
        <section className="px-6 md:px-12 py-24">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
                <div>
                  <span className="text-[#570CEF] font-semibold text-sm uppercase tracking-wider mb-2 block">What We Do</span>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Our Services</h2>
                  <p className="text-gray-500 mt-4 max-w-2xl text-lg">
                    Nexplan provides end-to-end development & deployment services for startups, companies and enterprises.
                  </p>
                </div>
                <Link href="/services" className="text-[#570CEF] font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  View All Services <ArrowRight size={20} />
                </Link>
              </div>
            </ScrollReveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <ScrollReveal delay={0}>
                <div className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CodeXml size={32} className="text-[#570CEF] group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="font-bold text-xl mt-6 mb-3">Custom Software Development</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    High-performance business software built to scale with your operations.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <div className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <Cloud size={32} className="text-[#570CEF] group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="font-bold text-xl mt-6 mb-3">Cloud & DevOps</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Deploy, optimize, and scale infrastructure on AWS/Azure/GCP.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <Shield size={32} className="text-[#570CEF] group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="font-bold text-xl mt-6 mb-3">Cybersecurity</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Security-first architecture, audits, vulnerability testing & compliance readiness.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <div className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <Workflow size={32} className="text-[#570CEF] group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="font-bold text-xl mt-6 mb-3">AI Automation</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Automate workflows using AI chatbots, OCR pipelines, and smart dashboards.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="px-6 md:px-12 py-24 bg-gray-50">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <span className="text-[#570CEF] font-semibold text-sm uppercase tracking-wider mb-2 block">About Us</span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6">Why Choose Nexplan?</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                We don't just build software; we build digital assets that drive growth. Our team combines technical expertise with creative innovation to deliver products that stand out.
              </p>

              <div className="space-y-4">
                {[
                  "Premium modern UI/UX Design",
                  "Fast delivery with Agile process",
                  "Secure systems & best practices",
                  "Post-launch support & upgrades"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white border border-gray-100 shadow-sm hover:border-[#570CEF]/30 transition-colors">
                    <CheckCircle className="text-[#570CEF] flex-shrink-0" size={20} />
                    <span className="font-medium text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link href="/about" className="inline-flex items-center px-8 py-4 rounded-full bg-gray-900 text-white font-semibold hover:bg-[#570CEF] transition-colors">
                  More About Us
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#570CEF] to-purple-400 rounded-3xl opacity-20 blur-2xl -z-10"></div>
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] relative">
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
                    alt="Nexplan Consultation"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                    <div className="text-white">
                      <p className="font-bold text-xl">Expert Team</p>
                      <p className="text-white/80 text-sm">Dedicated to your success</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* CUSTOMER REVIEWS */}
        <Testimonials />

        {/* CTA SECTION */}
        <section className="px-6 md:px-12 py-24">
          <div className="max-w-6xl mx-auto rounded-[2.5rem] bg-[linear-gradient(135deg,#570CEF_0%,#0e0e0e_90%)] p-10 md:p-20 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl shadow-[#570CEF]/20 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <div className="max-w-2xl relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Let’s Build Your <br />Next Product</h2>
              <p className="text-white/80 text-lg max-w-lg">
                Share your requirements and Nexplan will suggest the best tech stack and delivery plan.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 shrink-0 relative z-10">
              <Link href="/contact" className="px-8 py-4 rounded-xl bg-white text-black font-bold shadow-lg hover:bg-gray-100 transition text-center min-w-[170px]">
                Book Meeting
              </Link>
              <Link href="mailto:info@nexplan.in" className="px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 transition text-center min-w-[170px]">
                Email Us
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
