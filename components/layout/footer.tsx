import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react'

export function Footer() {
    return (
        <footer className="bg-black text-white py-12 md:py-16">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="inline-block">
                            <div className="bg-white/10 p-2 rounded-lg w-fit">
                                <Image
                                    src="/header-logo.png"
                                    alt="Nexplan Logo"
                                    width={140}
                                    height={46}
                                    className="object-contain"
                                />
                            </div>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Building the future of software with premium design, scalable architecture, and secure systems.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <Link href="#" className="text-gray-400 hover:text-[#570CEF] transition"><Twitter size={20} /></Link>
                            <Link href="#" className="text-gray-400 hover:text-[#570CEF] transition"><Linkedin size={20} /></Link>
                            <Link href="#" className="text-gray-400 hover:text-[#570CEF] transition"><Instagram size={20} /></Link>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Company</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
                            <li><Link href="/services" className="hover:text-white transition">Services</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition">Careers</Link></li>
                            <li><Link href="#" className="hover:text-white transition">Blog</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Legal</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-white transition">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-white transition">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-white transition">Cookie Policy</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Contact</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-[#570CEF] shrink-0 mt-0.5" />
                                <span>Koramangala,<br />Bangalore, India</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-[#570CEF] shrink-0" />
                                <span>+91 63806 40087</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-[#570CEF] shrink-0" />
                                <span>info@nexplan.in</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>© {new Date().getFullYear()} Nexplan Inc. All rights reserved.</p>
                    <a
                        href="https://www.arunkumarsathishkumar.me"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                    >
                        Design & Development by S.AK 🤍
                    </a>
                </div>
            </div>
        </footer>
    )
}
