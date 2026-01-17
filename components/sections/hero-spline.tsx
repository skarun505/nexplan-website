'use client'

import { ArrowRight, ShieldCheck, Cpu, Globe } from "lucide-react";
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";

export default function HeroSpline() {
    return (
        <section className="w-full px-4 md:px-10 py-10">
            <Card className="w-full min-h-[520px] bg-black/[0.96] relative overflow-hidden border-white/10 rounded-3xl">
                <Spotlight
                    className="-top-40 left-0 md:left-60 md:-top-20"
                    fill="white"
                />

                {/* Purple glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(87,12,239,0.35),transparent_45%)] z-[2]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(87,12,239,0.25),transparent_45%)] z-[2]" />

                <div className="flex flex-col-reverse lg:flex-row h-full relative z-10">
                    {/* Left content */}
                    <div className="flex-1 p-6 md:p-10 flex flex-col justify-center gap-6">
                        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-white/80 px-4 py-2 rounded-full w-fit">
                            <span className="w-2 h-2 rounded-full bg-[#570CEF]" />
                            Nexplan • IT Company
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight text-white">
                            We Build <span className="text-nex-gradient">Future-Ready</span> Software
                        </h1>

                        <p className="text-white/70 text-base md:text-lg max-w-xl">
                            Nexplan delivers premium web apps, mobile apps, automation, and cloud solutions for startups and enterprises.
                            Fast delivery. Modern UI. Strong security.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <a
                                href="#contact"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#570CEF] text-white font-semibold hover:opacity-90 transition"
                            >
                                Get Free Consultation <ArrowRight size={18} />
                            </a>

                            <a
                                href="#services"
                                className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-white/15 text-white/90 hover:bg-white/5 transition"
                            >
                                Explore Services
                            </a>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 max-w-xl">
                            <div className="flex items-center gap-2 text-white/80">
                                <ShieldCheck className="text-[#570CEF]" size={18} />
                                Secure Systems
                            </div>
                            <div className="flex items-center gap-2 text-white/80">
                                <Cpu className="text-[#570CEF]" size={18} />
                                Smart Automation
                            </div>
                            <div className="flex items-center gap-2 text-white/80">
                                <Globe className="text-[#570CEF]" size={18} />
                                Global Delivery
                            </div>
                        </div>
                    </div>

                    {/* Right 3D content */}
                    <div className="flex-1 relative min-h-[320px] lg:min-h-[520px] overflow-hidden">
                        {/* Aggressive scaling to hide bottom-right watermark */}
                        <div className="absolute inset-0 w-[125%] h-[125%] -left-[10%] -top-[10%]">
                            <SplineScene
                                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                                className="w-full h-full"
                            />
                        </div>
                        {/* Extra safety overlay for bottom-right just in case */}
                        <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-black rotate-45 z-50 pointer-events-none" />
                    </div>
                </div>
            </Card>
        </section>
    );
}
