import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FadeIn, ScrollReveal } from "@/components/animation/scroll-reveal"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, ArrowRight } from "lucide-react"
import Link from 'next/link'

// Dummy Data
const posts = [
    {
        id: 1,
        title: "The Future of AI in Enterprise Automation",
        excerpt: "How artificial intelligence is reshaping 2026 business workflows and what you need to prepare for.",
        date: "Jan 10, 2026",
        author: "Alex Rivera",
        category: "AI & Tech",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "Migrating Legacy Systems to the Cloud: A Step-by-Step Guide",
        excerpt: "Best practices for moving your on-premise infrastructure to AWS/Azure without downtime.",
        date: "Dec 28, 2025",
        author: "Sarah Chen",
        category: "Cloud Computing",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Top Cybersecurity Threats to Watch in 2026",
        excerpt: "Protect your organization from new vectors of attack including quantum decryption risks.",
        date: "Dec 15, 2025",
        author: "James Wilson",
        category: "Security",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "Why UX Design is the ROI Multiplier for SaaS",
        excerpt: "Investing in premium user experience design directly correlates with customer retention and revenue.",
        date: "Nov 30, 2025",
        author: "Emily Davis",
        category: "Design",
        image: "https://images.unsplash.com/photo-1586717791821-3f44a5638d48?auto=format&fit=crop&w=800&q=80"
    }
]

export default function BlogPage() {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50/50">
            <Header />

            <main className="flex-1 pt-24 pb-16">
                <section className="container mx-auto px-4 md:px-6 mb-12 text-center">
                    <FadeIn>
                        <Badge className="mb-4 bg-[#570CEF]/10 text-[#570CEF] hover:bg-[#570CEF]/20 border-none px-3 py-1">Our Insights</Badge>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-900">
                            Latest News & Articles
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Expert perspectives on technology, innovation, and digital transformation.
                        </p>
                    </FadeIn>
                </section>

                <section className="container mx-auto px-4 md:px-6 mb-20">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map((post, i) => (
                            <ScrollReveal key={post.id} delay={i * 0.1}>
                                <Link href={`#post-${post.id}`} className="block h-full group">
                                    <Card className="h-full border-gray-100 bg-white shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
                                        <div className="h-56 overflow-hidden relative">
                                            <img
                                                src={post.image}
                                                alt={post.title}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <Badge className="absolute top-4 left-4 bg-white/90 text-gray-900 border-none backdrop-blur-sm shadow-sm hover:bg-white">
                                                {post.category}
                                            </Badge>
                                        </div>
                                        <CardHeader>
                                            <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                                                <div className="flex items-center gap-1">
                                                    <Calendar size={14} />
                                                    {post.date}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <User size={14} />
                                                    {post.author}
                                                </div>
                                            </div>
                                            <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-[#570CEF] transition-colors leading-tight">
                                                {post.title}
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="flex-1">
                                            <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                                                {post.excerpt}
                                            </p>
                                        </CardContent>
                                        <CardFooter className="pt-0 border-t border-gray-50 mt-auto p-6">
                                            <span className="text-[#570CEF] font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                                                Read Article <ArrowRight size={16} />
                                            </span>
                                        </CardFooter>
                                    </Card>
                                </Link>
                            </ScrollReveal>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
