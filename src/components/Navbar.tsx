import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, Menu, X, Globe } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"
import { useLanguage } from "@/context/LanguageContext"

const languages = [
    { code: "en", label: "English" },
    { code: "hi", label: "हिंदी" },
    { code: "mr", label: "मराठी" },
    { code: "bh", label: "भोजपुरी" },
] as const

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const { pathname } = useLocation()
    const { language, setLanguage, t } = useLanguage()

    const links = [
        { to: "/", label: t.nav.home },
        { to: "/about", label: t.nav.about },
        { to: "/skills", label: t.nav.skills },
        { to: "/experience", label: t.nav.experience },
        { to: "/projects", label: t.nav.projects },
        { to: "/contact", label: t.nav.contact },
    ]
    const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to))

    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur">
            <div className="shell flex h-16 items-center gap-10">
                <Link to="/" className="flex items-center gap-2 text-xl font-semibold tracking-tight">
                    <motion.span whileHover={{ rotate: 90 }} className="h-[18px] w-[18px] bg-iris" />
                    Shivam
                </Link>

                <div className="hidden h-full gap-7 lg:flex">
                    {links.map(({ to, label }) => (
                        <Link
                            key={to}
                            to={to}
                            className={`relative flex items-center text-sm transition-colors hover:text-foreground ${isActive(to) ? "text-foreground" : "text-muted-foreground"}`}
                        >
                            {label}
                            {isActive(to) && (
                                <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-px h-0.5 bg-iris" />
                            )}
                        </Link>
                    ))}
                </div>

                <div className="ml-auto flex items-center gap-2">
                    <div className="relative group">
                        <button className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border hover:bg-accent" aria-label="Select Language">
                            <Globe className="h-4 w-4" />
                        </button>
                        <div className="invisible absolute right-0 top-full z-50 w-32 translate-y-1 pt-2 opacity-0 transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                            <div className="rounded border bg-popover py-1 text-popover-foreground shadow-lg">
                                {languages.map(({ code, label }) => (
                                    <button key={code} onClick={() => setLanguage(code)} className={`w-full px-4 py-2 text-left text-sm hover:bg-accent ${language === code ? "font-semibold text-iris" : ""}`}>
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <ModeToggle />

                    <Link to="/contact" className="btn btn-solid !hidden !h-9 sm:!inline-flex">
                        {t.hero.contactBtn} <ArrowRight className="h-4 w-4" />
                    </Link>

                    <button
                        className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border lg:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden lg:hidden"
                    >
                        {links.map(({ to, label }) => (
                            <Link key={to} to={to} onClick={() => setIsOpen(false)} className={`block border-t px-4 py-3 text-sm sm:px-8 ${isActive(to) ? "text-iris" : "text-muted-foreground"}`}>
                                {label}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}

export default Navbar
