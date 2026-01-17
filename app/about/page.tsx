import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ScrollReveal, FadeIn } from "@/components/animation/scroll-reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Briefcase, Zap } from "lucide-react"

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50/50">
            <Header />

            <main className="flex-1 pt-24 pb-16">
                {/* Hero */}
                <section className="container mx-auto px-4 md:px-6 mb-16 md:mb-24 text-center">
                    <FadeIn>
                        <div className="inline-flex items-center gap-2 bg-[#570CEF]/10 text-[#570CEF] px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                            Our Story
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-gray-900">
                            Driven by Innovation, <br className="hidden md:block" /> Defined by Excellence.
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
                            Nexplan was founded with a single mission: to bridge the gap between complex technology and seamless user experiences. We don't just write code; we build digital legacies.
                        </p>
                        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent max-w-4xl mx-auto" />
                    </FadeIn>
                </section>

                {/* Stats */}
                <section className="container mx-auto px-4 md:px-6 mb-20">
                    <ScrollReveal>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
                            <div className="text-center">
                                <div className="text-4xl font-bold text-[#570CEF] mb-2">5+</div>
                                <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Years Experience</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-[#570CEF] mb-2">100+</div>
                                <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Projects Delivered</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-[#570CEF] mb-2">50+</div>
                                <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Happy Clients</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-[#570CEF] mb-2">24/7</div>
                                <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Support Active</div>
                            </div>
                        </div>
                    </ScrollReveal>
                </section>

                {/* Values Section */}
                <section className="container mx-auto px-4 md:px-6 mb-20">
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="flex-1 space-y-8">
                            <h2 className="text-3xl font-bold text-gray-900">Our Core Values</h2>
                            <p className="text-gray-600 text-lg">Every project we undertake is guided by our commitment to quality, transparency, and innovation.</p>

                            <div className="grid gap-6">
                                {[
                                    { icon: Users, title: "Client-Centric", desc: "Your success is our success. We listen, adapt, and deliver." },
                                    { icon: Award, title: "Excellence", desc: "We hustle for perfection in every pixel and line of code." },
                                    { icon: Briefcase, title: "Professionalism", desc: "Reliable timelines, clear communication, and serious results." },
                                    { icon: Zap, title: "Innovation", desc: "We stay ahead of the curve so you don't have to." }
                                ].map((item, i) => (
                                    <ScrollReveal key={item.title} delay={i * 0.1}>
                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#570CEF]/10 flex items-center justify-center text-[#570CEF]">
                                                <item.icon size={24} />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-lg text-gray-900">{item.title}</h3>
                                                <p className="text-gray-500">{item.desc}</p>
                                            </div>
                                        </div>
                                    </ScrollReveal>
                                ))}
                            </div>
                        </div>
                        <div className="flex-1">
                            <ScrollReveal delay={0.3}>
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                                        alt="Team collaboration"
                                        className="w-full object-cover h-[500px]"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                                        <p className="text-white text-xl font-medium">"Great things in business are never done by one person."</p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
