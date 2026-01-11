'use client'

import {
    Layers,
    Zap,
    Cloud,
    Box,
    Hexagon,
    Triangle,
    Circle,
    Command
} from "lucide-react"

const logos = [
    { name: "TechFlow", icon: Layers },
    { name: "BoltShift", icon: Zap },
    { name: "CloudMatrix", icon: Cloud },
    { name: "CubeSystems", icon: Box },
    { name: "PolyGon", icon: Hexagon },
    { name: "DeltaCorp", icon: Triangle },
    { name: "OrbitAI", icon: Circle },
    { name: "CmdControl", icon: Command },
]

export function LogoTicker() {
    return (
        <section className="py-10 border-y border-gray-100 bg-gray-50/50 overflow-hidden">
            <div className="container mx-auto px-4 mb-6 text-center">
                <p className="text-sm font-medium text-gray-500">Trusted by innovative companies across India</p>
            </div>
            <div className="relative flex overflow-x-hidden group">
                <div className="animate-marquee whitespace-nowrap flex items-center gap-16 md:gap-24 px-16">
                    {/* First set */}
                    {logos.map((logo, i) => (
                        <div key={i} className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity cursor-pointer group/logo">
                            <logo.icon className="h-8 w-8 text-gray-400 group-hover/logo:text-[#570CEF] transition-colors" />
                            <span className="text-xl font-bold text-gray-400 group-hover/logo:text-gray-900 transition-colors hidden md:block">
                                {logo.name}
                            </span>
                        </div>
                    ))}
                    {/* Duplicate set for infinity loop */}
                    {logos.map((logo, i) => (
                        <div key={`dup-${i}`} className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity cursor-pointer group/logo">
                            <logo.icon className="h-8 w-8 text-gray-400 group-hover/logo:text-[#570CEF] transition-colors" />
                            <span className="text-xl font-bold text-gray-400 group-hover/logo:text-gray-900 transition-colors hidden md:block">
                                {logo.name}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-16 md:gap-24 px-16 ml-16 md:ml-24">
                    {/* Second Loop Logic handled by CSS animation usually, but simple flex duplication works best for React without external libs */}
                </div>
            </div>
        </section>
    )
}
