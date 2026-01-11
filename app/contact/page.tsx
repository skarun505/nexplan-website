import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ScrollReveal, FadeIn } from "@/components/animation/scroll-reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Mail, MapPin, Phone, Clock } from "lucide-react"

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50/50">
            <Header />

            <main className="flex-1 pt-24 pb-16">
                <section className="container mx-auto px-4 md:px-6 mb-16 text-center">
                    <FadeIn>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-900">
                            Get in Touch
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                        </p>
                    </FadeIn>
                </section>

                <section className="container mx-auto px-4 md:px-6 mb-20">
                    <div className="grid lg:grid-cols-3 gap-10">
                        {/* Contact Info */}
                        <div className="lg:col-span-1 space-y-6">
                            <ScrollReveal>
                                <Card className="border-none shadow-md bg-white">
                                    <CardContent className="p-8 space-y-8">
                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#570CEF]/10 flex items-center justify-center text-[#570CEF]">
                                                <Mail size={20} />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900">Email</h3>
                                                <p className="text-gray-500 text-sm">info@nexplan.in</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#570CEF]/10 flex items-center justify-center text-[#570CEF]">
                                                <Phone size={20} />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900">Phone</h3>
                                                <p className="text-gray-500 text-sm">+91 63806 40087</p>
                                                <p className="text-gray-500 text-sm">Mon-Fri from 9am to 6pm</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#570CEF]/10 flex items-center justify-center text-[#570CEF]">
                                                <MapPin size={20} />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900">Office</h3>
                                                <p className="text-gray-500 text-sm">
                                                    Koramangala,<br />
                                                    Bangalore, India
                                                </p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Google Map Embed */}
                                <div className="rounded-xl overflow-hidden shadow-md h-64 mt-6 border border-gray-100">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15555.334638368735!2d77.60803730000001!3d12.93442655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae144ed898fc2d%3A0x1681f38e8c00ae56!2sKoramangala%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>

                            </ScrollReveal>
                        </div>

                        {/* Form */}
                        <div className="lg:col-span-2">
                            <ScrollReveal delay={0.2}>
                                <Card className="border-none shadow-md bg-white">
                                    <CardContent className="p-8 md:p-10">
                                        <form className="space-y-6">
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <Label htmlFor="name">Full Name</Label>
                                                    <Input id="name" placeholder="John Doe" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="email">Email</Label>
                                                    <Input id="email" type="email" placeholder="john@example.com" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="subject">Subject</Label>
                                                <Input id="subject" placeholder="Project Inquiry" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="message">Message</Label>
                                                <Textarea id="message" placeholder="Tell us about your project..." className="min-h-[150px]" />
                                            </div>
                                            <Button type="button" className="w-full bg-[#570CEF] hover:bg-[#4a0bc9] text-white py-6 text-lg rounded-xl">
                                                Send Message
                                            </Button>
                                        </form>
                                    </CardContent>
                                </Card>
                            </ScrollReveal>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
