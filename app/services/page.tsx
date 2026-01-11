import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ScrollReveal, FadeIn } from "@/components/animation/scroll-reveal"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Code2, Smartphone, Cloud, Shield, Database, BrainCircuit, ArrowRight } from "lucide-react"
import Link from "next/link"

const services = [
    {
        title: "Web Development",
        desc: "Scalable, high-performance web applications built with React, Next.js, and modern frameworks.",
        icon: Code2,
        features: ["SPA & PWA Development", "E-commerce Solutions", "CMS Integration"]
    },
    {
        title: "Mobile Apps",
        desc: "Native and cross-platform mobile apps that provide seamless user experiences on iOS and Android.",
        icon: Smartphone,
        features: ["React Native / Flutter", "iOS & Android", "App Store Optimization"]
    },
    {
        title: "Cloud Solutions",
        desc: "Secure cloud infrastructure setup, migration, and management on AWS, Azure, and Google Cloud.",
        icon: Cloud,
        features: ["DevOps Automation", "Serverless Architecture", "Cloud Security"]
    },
    {
        title: "Cybersecurity",
        desc: "Comprehensive security audits and implementation to protect your data and compliance.",
        icon: Shield,
        features: ["Vulnerability Assessment", "Penetration Testing", "Compliance (GDPR/HIPAA)"]
    },
    {
        title: "Data Engineering",
        desc: "Transform raw data into actionable insights with robust heavy-duty data pipelines.",
        icon: Database,
        features: ["Big Data Analytics", "ETL Pipelines", "Data Warehousing"]
    },
    {
        title: "AI & Automation",
        desc: "Leverage artificial intelligence to automate workflows and enhance decision-making.",
        icon: BrainCircuit,
        features: ["Machine Learning Models", "RPA Implementation", "Chatbots & Assistants"]
    }
]

export default function ServicesPage() {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50/50">
            <Header />

            <main className="flex-1 pt-24 pb-16">
                <section className="container mx-auto px-4 md:px-6 mb-16 text-center">
                    <FadeIn>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-900">
                            Our Expertise
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            We deliver end-to-end technology solutions tailored to your business needs. From concept to deployment, we handle it all.
                        </p>
                    </FadeIn>
                </section>

                <section className="container mx-auto px-4 md:px-6 mb-20">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((s, i) => (
                            <ScrollReveal key={s.title} delay={i * 0.1}>
                                <Card className="h-full hover:shadow-lg transition-shadow border-gray-100 bg-white">
                                    <CardHeader>
                                        <div className="w-12 h-12 rounded-lg bg-[#570CEF]/10 flex items-center justify-center text-[#570CEF] mb-4">
                                            <s.icon size={24} />
                                        </div>
                                        <CardTitle className="text-xl font-bold text-gray-900">{s.title}</CardTitle>
                                        <CardDescription className="text-base text-gray-500 mt-2">{s.desc}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="space-y-2 mb-6">
                                            {s.features.map(f => (
                                                <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-[#570CEF]" />
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                        <Link href="/contact" className="text-[#570CEF] font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                                            Book Consultation <ArrowRight size={16} />
                                        </Link>
                                    </CardContent>
                                </Card>
                            </ScrollReveal>
                        ))}
                    </div>
                </section>

                <section className="container mx-auto px-4 md:px-6">
                    <div className="bg-[#570CEF] rounded-3xl p-10 md:p-16 text-center text-white">
                        <ScrollReveal>
                            <h2 className="text-3xl font-bold mb-4">Ready to start your project?</h2>
                            <p className="text-white/80 max-w-xl mx-auto mb-8 text-lg">
                                Get in touch with us today for a free consultation and quote.
                            </p>
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-white text-[#570CEF] font-bold shadow-lg hover:bg-gray-100 transition"
                            >
                                Contact Us
                            </Link>
                        </ScrollReveal>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
