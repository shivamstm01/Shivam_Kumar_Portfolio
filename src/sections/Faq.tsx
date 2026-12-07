import { useState } from "react"
import { motion } from "framer-motion"
import { Plus } from "lucide-react"
import { Reveal } from "@/components/motion"

type FaqProps = {
    title: string
    items: { q: string; a: string }[]
}

const Faq = ({ title, items }: FaqProps) => {
    const [open, setOpen] = useState<number | null>(0)

    // Same questions and answers as on screen, in the format search engines read
    const schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
        })),
    }

    return (
        <section id="faq" className="shell grid gap-10 border-t py-20 lg:grid-cols-[1fr_2fr]">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
            <Reveal>
                <p className="eyebrow mb-4">FAQ</p>
                <h2 className="text-3xl font-medium md:text-5xl">{title}</h2>
            </Reveal>
            <div className="border-t">
                {items.map(({ q, a }, i) => {
                    const isOpen = open === i
                    return (
                        <div key={i} className="border-b">
                            <h3>
                                <button
                                    id={`faq-q-${i}`}
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-a-${i}`}
                                    onClick={() => setOpen(isOpen ? null : i)}
                                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-medium transition-colors hover:text-iris"
                                >
                                    {q}
                                    <Plus className={`h-5 w-5 shrink-0 text-iris transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                                </button>
                            </h3>
                            {/* Answers stay in the page when closed, so crawlers can read them */}
                            <motion.div
                                id={`faq-a-${i}`}
                                role="region"
                                aria-labelledby={`faq-q-${i}`}
                                inert={!isOpen}
                                initial={false}
                                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                            >
                                <p className="max-w-3xl pb-6 text-muted-foreground">{a}</p>
                            </motion.div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default Faq
