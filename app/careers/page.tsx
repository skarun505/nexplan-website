import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FadeIn, ScrollReveal } from "@/components/animation/scroll-reveal"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Briefcase, ArrowRight } from "lucide-react"

const jobs = [
    {
        id: 1,
        title: "Senior Full Stack Engineer",
        department: "Engineering",
        type: "Full-time",
        location: "Bangalore (Hybrid)",
        salary: "₹25L - ₹40L",
        description: "We are looking for an experienced Full Stack Engineer (React/Node.js) to lead our core product team."
    },
    {
        id: 2,
        title: "UI/UX Designer",
        department: "Design",
        type: "Full-time",
        location: "Bangalore (Remote)",
        salary: "₹12L - ₹20L",
        description: "Join our creative team to design world-class digital experiences for our global clients."
    },
    {
        id: 3,
        title: "DevOps Engineer",
        department: "Infrastructure",
        type: "Contract",
        location: "Remote",
        salary: "$30 - $50 / hr",
        description: "Help us scale our cloud infrastructure on AWS and automate deployment pipelines."
    },
    {
        id: 4,
        title: "Project Manager",
        department: "Management",
        type: "Full-time",
        location: "Bangalore (On-site)",
        salary: "₹15L - ₹25L",
        description: "Coordinate cross-functional teams and ensure timely delivery of high-impact projects."
    }
]

export default function CareersPage() {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50/50">
            <Header />

            <main className="flex-1 pt-24 pb-16">
                <section className="container mx-auto px-4 md:px-6 mb-16 text-center">
                    <FadeIn>
                        <Badge className="mb-4 bg-[#570CEF]/10 text-[#570CEF] hover:bg-[#570CEF]/20 border-none px-3 py-1">We are hiring</Badge>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-900">
                            Join the Nexplan Team
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                            Build the future of technology with us. We offer competitive salaries, flexible work hours, and a culture of innovation.
                        </p>
                        <div className="flex justify-center gap-4">
                            <Button className="bg-[#570CEF] hover:bg-[#4a0bc9] text-white rounded-full px-8 py-6 text-lg">
                                View Openings
                            </Button>
                        </div>
                    </FadeIn>
                </section>

                <section className="container mx-auto px-4 md:px-6 mb-20">
                    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
                        {jobs.map((job, i) => (
                            <ScrollReveal key={job.id} delay={i * 0.1}>
                                <Card className="hover:shadow-lg transition-shadow border-gray-100 bg-white">
                                    <CardHeader className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-2">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <CardTitle className="text-xl font-bold text-gray-900">{job.title}</CardTitle>
                                                <Badge variant="secondary" className="bg-gray-100 text-gray-600 hover:bg-gray-200">
                                                    {job.department}
                                                </Badge>
                                            </div>
                                            <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                                                <div className="flex items-center gap-1">
                                                    <Briefcase size={16} />
                                                    {job.type}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <MapPin size={16} />
                                                    {job.location}
                                                </div>
                                                <div className="flex items-center gap-1 text-green-600 font-medium">
                                                    <Clock size={16} />
                                                    {job.salary}
                                                </div>
                                            </div>
                                        </div>
                                        <Button variant="outline" className="shrink-0 border-[#570CEF] text-[#570CEF] hover:bg-[#570CEF] hover:text-white rounded-full">
                                            Apply Now
                                        </Button>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-gray-600 text-sm">
                                            {job.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </ScrollReveal>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
