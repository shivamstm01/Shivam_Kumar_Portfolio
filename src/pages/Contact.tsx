import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mail, MapPin, Phone, Send, CheckCircle } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import SEO from "@/components/SEO"
import Faq from "@/sections/Faq"
import { homeContent } from "@/data/home"
import { pageFaqs } from "@/data/faqs"
import { seoKeywords } from "@/data/seo"
import { PageHeader } from "@/components/motion"

const Contact = () => {
    const { t, language } = useLanguage()
    const [isSubmitted, setIsSubmitted] = useState(false)

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=shivamstm01@gmail.com&su=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
            `${formData.message}\n\nRegards,\n${formData.name}\n${formData.email}`
        )}`

        window.open(gmailLink, '_blank')

        // Show the next step once the Gmail tab has opened
        setTimeout(() => {
            setIsSubmitted(true)
            setFormData({ name: "", email: "", subject: "", message: "" })
        }, 500)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target
        setFormData(prev => ({ ...prev, [id]: value }))
    }

    return (
        <div>
            <SEO
                title="Contact Me"
                description="Get in touch with Shivam Kumar for collaboration, job opportunities, or just to say hi."
                keywords={seoKeywords.contact}
                url="/contact"
            />
            <PageHeader eyebrow={t.nav.contact} title={t.contact.title} subtitle={t.contact.subtitle} />

            <div className="shell grid gap-12 py-16 md:grid-cols-2">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="space-y-8"
                >
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">{t.contact.infoTitle}</h3>
                        <p className="text-muted-foreground">
                            {t.contact.infoDesc}
                        </p>

                        <div className="space-y-4">
                            <motion.div
                                whileHover={{ x: 6 }}
                                className="flex items-center space-x-4 p-3 border-b hover:bg-muted transition-colors"
                            >
                                <div className="border p-3 rounded-[2px] text-iris">
                                    <Mail className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="font-medium">{t.contact.email}</p>
                                    <a href="mailto:shivamstm01@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                                        shivamstm01@gmail.com
                                    </a>
                                </div>
                            </motion.div>

                            <motion.div
                                whileHover={{ x: 6 }}
                                className="flex items-center space-x-4 p-3 border-b hover:bg-muted transition-colors"
                            >
                                <div className="border p-3 rounded-[2px] text-iris">
                                    <Phone className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="font-medium">{t.contact.call}</p>
                                    <a href="tel:+916201763368" className="text-muted-foreground hover:text-primary transition-colors">
                                        +91 6201763368
                                    </a>
                                </div>
                            </motion.div>

                            <motion.div
                                whileHover={{ x: 6 }}
                                className="flex items-center space-x-4 p-3 border-b hover:bg-muted transition-colors"
                            >
                                <div className="border p-3 rounded-[2px] text-iris">
                                    <MapPin className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="font-medium">{t.contact.location}</p>
                                    <p className="text-muted-foreground">Sitamarhi, Bihar</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="rounded border bg-card text-card-foreground p-6 lg:p-8 relative overflow-hidden"
                >
                    <AnimatePresence mode="wait">
                        {isSubmitted ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="flex flex-col items-center justify-center h-full min-h-[400px] text-center space-y-4"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                                    className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400"
                                >
                                    <CheckCircle className="w-10 h-10" />
                                </motion.div>
                                <h3 className="text-2xl font-bold">Almost done!</h3>
                                <p className="text-muted-foreground max-w-xs">
                                    Your message is ready in a new Gmail tab. Press Send there to deliver it.
                                </p>
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="mt-4 text-sm text-primary hover:underline"
                                >
                                    Send another message
                                </button>
                            </motion.div>
                        ) : (
                            <motion.form
                                key="form"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onSubmit={handleSubmit}
                                className="space-y-4"
                            >
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                            {t.contact.form.name}
                                        </label>
                                        <input
                                            id="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="field"
                                            placeholder={t.contact.form.placeholderName}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                            {t.contact.form.email}
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="field"
                                            placeholder={t.contact.form.placeholderEmail}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="subject" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                        {t.contact.form.subject}
                                    </label>
                                    <input
                                        id="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="field"
                                        placeholder={t.contact.form.placeholderSubject}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                        {t.contact.form.message}
                                    </label>
                                    <textarea
                                        id="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="field min-h-[140px]"
                                        placeholder={t.contact.form.placeholderMessage}
                                        required
                                    />
                                </div>

                                <button type="submit" className="btn btn-solid w-full">
                                    {t.contact.form.send} <Send className="h-4 w-4" />
                                </button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>

            <Faq title={homeContent[language].faqTitle} items={pageFaqs[language].contact} />
        </div>
    )
}

export default Contact
