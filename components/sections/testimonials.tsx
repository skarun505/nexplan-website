'use client'

import { FadeIn, ScrollReveal } from "@/components/animation/scroll-reveal"
import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const reviews = [
    {
        id: 1,
        name: "Aarav Sharma",
        role: "CEO, TechFlow India",
        content: "Nexplan transformed our legacy system into a high-speed cloud platform. Their team's understanding of Indian enterprise needs is unmatched.",
        rating: 5,
        avatar: "AS"
    },
    {
        id: 2,
        name: "Priya Patel",
        role: "Founder, DesiCart",
        content: "We needed a robust e-commerce app that could handle high traffic during festive sales. Nexplan delivered beyond our expectations.",
        rating: 5,
        avatar: "PP"
    },
    {
        id: 3,
        name: "Rohan Gupta",
        role: "CTO, FinServe",
        content: "Security was our top priority. Nexplan's cybersecurity audit and subsequent implementation gave us the confidence to scale.",
        rating: 5,
        avatar: "RG"
    },
    {
        id: 4,
        name: "Ananya Reddy",
        role: "Director, GreenEnergy",
        content: "Professional, timely, and innovative. The UI/UX design they created for our dashboard is simply stunning and very user-friendly.",
        rating: 5,
        avatar: "AR"
    }
]

export function Testimonials() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-100 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-50 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <FadeIn>
                    <div className="text-center mb-16 max-w-2xl mx-auto">
                        <span className="text-[#570CEF] font-semibold text-sm uppercase tracking-wider mb-2 block">Testimonials</span>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
                            Trusted by Indian Business Leaders
                        </h2>
                        <p className="text-lg text-gray-600">
                            See what our clients have to say about working with us.
                        </p>
                    </div>
                </FadeIn>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {reviews.map((review, i) => (
                        <ScrollReveal key={review.id} delay={i * 0.1}>
                            <Card className="h-full border-gray-100 shadow-sm hover:shadow-lg transition-shadow bg-white/80 backdrop-blur-sm">
                                <CardContent className="p-6 flex flex-col h-full">
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                                        ))}
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
                                        "{review.content}"
                                    </p>
                                    <div className="flex items-center gap-3 mt-auto border-t border-gray-100 pt-4">
                                        <Avatar className="h-10 w-10 border border-gray-200">
                                            <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${review.avatar}&backgroundColor=570CEF&textColor=ffffff`} />
                                            <AvatarFallback>{review.avatar}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-900">{review.name}</p>
                                            <p className="text-xs text-gray-500">{review.role}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
