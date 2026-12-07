import { Link } from "react-router-dom"
import { useLanguage } from "@/context/LanguageContext"

const Footer = () => {
    const { t } = useLanguage()

    return (
        <footer className="border-t bg-background">
            <div className="shell flex flex-wrap items-center justify-between gap-6 py-10">
                <Link to="/" className="flex items-center gap-2 text-lg font-semibold">
                    <span className="h-4 w-4 bg-iris" />
                    Shivam
                </Link>
                <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                    <Link to="/about" className="hover:text-foreground">{t.nav.about}</Link>
                    <Link to="/skills" className="hover:text-foreground">{t.nav.skills}</Link>
                    <Link to="/experience" className="hover:text-foreground">{t.nav.experience}</Link>
                    <Link to="/projects" className="hover:text-foreground">{t.nav.projects}</Link>
                    <Link to="/contact" className="hover:text-foreground">{t.nav.contact}</Link>
                </div>
                <p className="w-full font-mono text-xs text-muted-foreground">
                    © {new Date().getFullYear()} Shivam Kumar. All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer
