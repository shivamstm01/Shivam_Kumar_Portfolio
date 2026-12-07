import { motion } from "framer-motion"
import type { ReactNode } from "react"

const EASE = [0.16, 1, 0.3, 1] as const

type RevealProps = {
    children: ReactNode
    className?: string
    delay?: number
}

/** Rises and fades in the first time it scrolls into view. */
export const Reveal = ({ children, className, delay = 0 }: RevealProps) => (
    <motion.div
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
        transition={{ duration: 0.64, ease: EASE, delay }}
    >
        {children}
    </motion.div>
)

/** Words come up one after another. Splits on spaces so Devanagari stays intact. */
export const Words = ({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) => (
    <span className={className}>
        {text.split(" ").map((word, i) => (
            <span key={`${text}-${i}`}>
                <motion.span
                    className="inline-block"
                    initial={{ opacity: 0, y: "0.42em", filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.64, ease: EASE, delay: delay + i * 0.06 }}
                >
                    {word}
                </motion.span>{" "}
            </span>
        ))}
    </span>
)

export const PageHeader = ({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) => (
    <header className="relative border-b">
        <div className="grid-bg" />
        <div className="shell relative py-16 md:py-24">
            <p className="eyebrow mb-4">{eyebrow}</p>
            <h1 className="text-4xl font-medium leading-tight md:text-6xl lg:text-7xl">
                <Words text={title} />
            </h1>
            {subtitle && (
                <Reveal delay={0.2}>
                    <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{subtitle}</p>
                </Reveal>
            )}
        </div>
    </header>
)
