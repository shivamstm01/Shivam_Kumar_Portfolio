import { useEffect } from "react"
import { useLocation, useOutlet } from "react-router-dom"
import { MotionConfig, motion, useScroll } from "framer-motion"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { useLanguage } from "@/context/LanguageContext"

const RootLayout = () => {
    const { pathname } = useLocation()
    const outlet = useOutlet()
    const { language } = useLanguage()
    const { scrollYProgress } = useScroll()

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [pathname])

    return (
        <MotionConfig reducedMotion="user">
            <div className={`flex min-h-screen flex-col bg-background text-foreground antialiased overflow-x-clip ${language === "en" ? "" : "indic"}`}>
                <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-iris" />
                <Navbar />
                <motion.main
                    key={pathname}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 flex flex-col"
                >
                    {outlet}
                </motion.main>
                <Footer />
            </div>
        </MotionConfig>
    )
}

export default RootLayout
