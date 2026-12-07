import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, Github, Instagram, Linkedin, Mail, Code, Database, Server, Wrench } from "lucide-react"
import { Link } from "react-router-dom"
import { useLanguage } from "@/context/LanguageContext"
import { skillsData, type Skill } from "@/data/skills"
import { Reveal, Words } from "@/components/motion"

const EASE = [0.16, 1, 0.3, 1] as const

const rotating = ["React.js", "Angular", "Node.js", "Java Spring Boot", "TypeScript"]

const socials = [
    { href: "https://github.com/shivamstm01", Icon: Github, label: "GitHub" },
    { href: "https://www.linkedin.com/in/shivam-kumar-31ba7b169/", Icon: Linkedin, label: "LinkedIn" },
    { href: "https://www.instagram.com/shivamshri6201/", Icon: Instagram, label: "Instagram" },
    { href: "mailto:shivamstm01@gmail.com", Icon: Mail, label: "Email" },
]

const names = (category: Skill["category"], count: number) =>
    skillsData.filter((s) => s.category === category).slice(0, count).map((s) => s.name).join(" · ")

const nodes = [
    { title: "Frontend", text: "React.js · Angular (8+)", Icon: Code },
    { title: "Backend", text: names("Backend", 2), Icon: Server },
    { title: "Databases", text: names("Databases", 2), Icon: Database },
    { title: "Tools", text: names("Tools", 3), Icon: Wrench },
]

const terminal = [
    "$ whoami",
    "Shivam Kumar",
    "$ cat languages.txt",
    names("Languages", 4),
    "$ cat backend.txt",
    names("Backend", 3),
]

const RotatingWord = () => {
    const [index, setIndex] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => setIndex((i) => (i + 1) % rotating.length), 2200)
        return () => clearInterval(timer)
    }, [])

    return (
        <span className="inline-block text-iris">
            <AnimatePresence mode="wait">
                <motion.span
                    key={rotating[index]}
                    className="inline-block"
                    initial={{ opacity: 0, y: "0.3em", filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: "-0.16em", filter: "blur(6px)" }}
                    transition={{ duration: 0.4, ease: EASE }}
                >
                    {rotating[index]}
                </motion.span>
            </AnimatePresence>
        </span>
    )
}

const Terminal = () => {
    const [chars, setChars] = useState(0)
    const total = terminal.join("\n").length

    useEffect(() => {
        // types the text, holds for a moment, then starts again
        const timer = setInterval(() => setChars((c) => (c > total + 80 ? 0 : c + 1)), 45)
        return () => clearInterval(timer)
    }, [total])

    return (
        <div className="min-h-[220px] rounded border border-white/10 bg-[#0d0d0d] font-mono text-xs text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white/50">
                <span>shivam · portfolio</span>
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            </div>
            <pre className="whitespace-pre-wrap p-4 leading-6">
                {terminal.join("\n").slice(0, chars)}
                <span className="animate-pulse text-iris">▍</span>
            </pre>
        </div>
    )
}

const Hero = () => {
    const { t } = useLanguage()

    return (
        <section className="relative">
            <div className="grid-bg" />
            <div className="shell relative pb-16 pt-16 md:pt-24">
                <Reveal>
                    <p className="eyebrow mb-6">{t.hero.welcome}</p>
                </Reveal>

                <h1 className="text-5xl font-medium leading-[1.05] sm:text-7xl lg:text-8xl">
                    <Words text="Hi, I'm Shivam Kumar" />
                </h1>
                <p className="mt-4 min-h-[1.5em] text-2xl font-medium tracking-tight md:text-4xl">
                    <RotatingWord />
                </p>

                <Reveal delay={0.3}>
                    <p className="mt-4 text-lg text-muted-foreground md:text-xl">{t.hero.role}</p>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <Link to="/projects" className="btn btn-solid">
                            {t.hero.projectsBtn} <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link to="/contact" className="btn btn-ghost">{t.hero.contactBtn}</Link>
                        <div className="flex gap-1 sm:ml-4">
                            {socials.map(({ href, Icon, label }) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    whileHover={{ y: -3 }}
                                    whileTap={{ scale: 0.92 }}
                                    className="inline-flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:text-iris"
                                >
                                    <Icon className="h-5 w-5" />
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </Reveal>

                {/* Gradient panel that opens from the bottom, with connected cards */}
                <motion.div
                    initial={{ clipPath: "inset(100% 0 0 0)" }}
                    animate={{ clipPath: "inset(0% 0 0 0)" }}
                    transition={{ duration: 1.2, ease: EASE, delay: 0.4 }}
                    className="mt-14 grid gap-8 rounded bg-gradient-to-br from-[#e1e3fc] via-[#b3b1fa] to-[#581ccb] p-4 sm:p-8 lg:grid-cols-[1.5fr_1fr] lg:p-12 dark:from-[#1f1342] dark:via-[#2e1964] dark:to-[#581ccb]"
                >
                    <div className="grid content-center gap-x-10 gap-y-8 sm:grid-cols-2">
                        {nodes.map(({ title, text, Icon }, i) => (
                            <motion.div
                                key={title}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, ease: EASE, delay: 0.9 + i * 0.12 }}
                                className="relative"
                            >
                                <motion.div whileHover={{ y: -4 }} className="flex items-center gap-3 rounded border bg-background p-4 text-foreground shadow-lg">
                                    <Icon className="h-5 w-5 shrink-0 text-iris" />
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium">{title}</p>
                                        <p className="text-xs text-muted-foreground">{text}</p>
                                    </div>
                                </motion.div>
                                {i % 2 === 0 && (
                                    <motion.span
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ duration: 0.5, ease: EASE, delay: 1.5 + i * 0.1 }}
                                        className="absolute left-full top-1/2 hidden h-px w-10 origin-left bg-white/80 sm:block"
                                    />
                                )}
                            </motion.div>
                        ))}
                    </div>
                    <Terminal />
                </motion.div>
            </div>

            {/* Endless skills strip */}
            <div className="marquee relative border-y py-6">
                <div className="marquee-track">
                    {[0, 1].map((copy) => (
                        <ul key={copy} aria-hidden={copy === 1} className="flex">
                            {skillsData.slice(0, 20).map((skill) => (
                                <li key={skill.name} className="whitespace-nowrap px-8 text-xl font-medium text-muted-foreground transition-colors hover:text-foreground">
                                    {skill.name}
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Hero
