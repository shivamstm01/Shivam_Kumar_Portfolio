import { experienceData } from "@/data/experience"
import { MapPin } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import SEO from "@/components/SEO"
import Faq from "@/sections/Faq"
import { homeContent } from "@/data/home"
import { pageFaqs } from "@/data/faqs"
import { seoKeywords } from "@/data/seo"
import { PageHeader, Reveal } from "@/components/motion"

const Experience = () => {
    const { t, language } = useLanguage()
    const experiences = experienceData[language]

    return (
        <div>
            <SEO
                title="Experience"
                description="Shivam Kumar's professional experience as a Senior Frontend Developer and Software Engineer at Newrise Technosys, Capital Hub and Wittybrains Software Technologies."
                keywords={seoKeywords.experience}
                url="/experience"
            />
            <PageHeader eyebrow={t.nav.experience} title={t.experience.title} subtitle={t.experience.subtitle} />

            {experiences.map((item) => (
                <section key={item.id} className="shell grid gap-8 border-b py-14 lg:grid-cols-[1fr_2fr]">
                    <Reveal>
                        <div className="lg:sticky lg:top-24">
                            <p className="eyebrow">{item.date}</p>
                            <h2 className="mt-3 text-3xl font-medium">{item.role}</h2>
                            <p className="mt-2 font-medium">{item.company}</p>
                            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4" /> {item.location}
                            </p>
                        </div>
                    </Reveal>
                    <ul>
                        {item.description.map((desc, i) => (
                            <li key={i} className="border-b last:border-b-0">
                                <Reveal delay={Math.min(i, 4) * 0.05} className="group flex gap-4 py-4 text-muted-foreground transition-colors hover:text-foreground">
                                    <span className="text-iris transition-transform group-hover:translate-x-1">→</span>
                                    <span>{desc}</span>
                                </Reveal>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}

            <Faq title={homeContent[language].faqTitle} items={pageFaqs[language].experience} />
        </div>
    )
}

export default Experience
