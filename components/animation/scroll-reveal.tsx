'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface ScrollRevealProps {
    children: ReactNode
    className?: string
    width?: 'fit-content' | '100%'
    delay?: number
}

export function ScrollReveal({ children, className, width = '100%', delay = 0 }: ScrollRevealProps) {
    return (
        <div style={{ width }} className={className}>
            <motion.div
                variants={{
                    hidden: { opacity: 0, y: 75 },
                    visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
                viewport={{ once: true }}
            >
                {children}
            </motion.div>
        </div>
    )
}

export function FadeIn({ children, className, delay = 0 }: { children: ReactNode, className?: string, delay?: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: delay }}
            viewport={{ once: true }}
            className={className}
        >
            {children}
        </motion.div>
    )
}
