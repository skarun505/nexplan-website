'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
} from "@/components/ui/sheet"
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { cn } from "@/lib/utils"

export function Header() {
    const { scrollY } = useScroll()
    const [scrolled, setScrolled] = useState(false)

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50)
    })

    // Full updated navigation links
    const navLinks = [
        { name: "About", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Blog", href: "/blog" },
        { name: "Careers", href: "/careers" },
        { name: "Contact", href: "/contact" },
    ]

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={cn(
                "fixed left-0 right-0 z-50 transition-all duration-500 ease-in-out",
                scrolled
                    ? "top-4 mx-auto w-fit rounded-full border border-black/5 bg-white/80 backdrop-blur-md shadow-lg py-2 px-6"
                    : "top-0 w-full bg-transparent py-4 px-4 md:px-6"
            )}
        >
            <div className={cn(
                "flex items-center justify-between gap-8",
                !scrolled && "container mx-auto"
            )}>
                {/* Logo */}
                <Link href="/" className="flex-shrink-0">
                    <Image
                        src="/header-logo-final.png"
                        alt="Nexplan Logo"
                        width={scrolled ? 100 : 120}
                        height={scrolled ? 30 : 40}
                        className="object-contain h-auto w-auto max-h-[40px]"
                        priority
                    />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-[#570CEF]",
                                // When not scrolled (transparent background), keep text darker if on white bg, 
                                // but previously user had white text on dark. 
                                // Current theme is white pages, so dark text is safe.
                                "text-gray-700"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Button asChild className="bg-[#570CEF] hover:bg-[#4a0bc9] text-white rounded-full px-5 h-9 text-sm shadow-md">
                        <Link href="/contact">Get Quote</Link>
                    </Button>
                </nav>

                {/* Mobile Nav */}
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="-mr-2">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                            <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                            <div className="flex flex-col gap-6 mt-10">
                                <Link href="/" className="flex-shrink-0">
                                    <Image
                                        src="/logo.png"
                                        alt="Nexplan Logo"
                                        width={120}
                                        height={40}
                                        className="object-contain"
                                    />
                                </Link>
                                <div className="flex flex-col gap-4">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.name}
                                            href={link.href}
                                            className="text-lg font-medium text-gray-600 hover:text-[#570CEF] hover:bg-gray-50 px-4 py-2 rounded-lg transition-all"
                                        >
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>
                                <Button asChild className="bg-[#570CEF] hover:bg-[#4a0bc9] w-full rounded-xl py-6 text-lg mt-4">
                                    <Link href="/contact">Get Started</Link>
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </motion.header>
    )
}
