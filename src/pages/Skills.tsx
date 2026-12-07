import { skillsData } from "@/data/skills"
import { useLanguage } from "@/context/LanguageContext"
import SEO from "@/components/SEO"
import Faq from "@/sections/Faq"
import { homeContent } from "@/data/home"
import { pageFaqs } from "@/data/faqs"
import { seoKeywords } from "@/data/seo"
import { PageHeader, Reveal } from "@/components/motion"

const Skills = () => {
    const { t, language } = useLanguage()
    const categories = ["Languages", "Frontend", "Backend", "Databases", "Tools", "Other"] as const

    return (
        <div>
            <SEO
                title="Skills"
                description="Shivam Kumar's technical skills: React, Angular, TypeScript, Node.js, Express.js, Java Spring Boot, MongoDB, MySQL and DevOps tools."
                keywords={seoKeywords.skills}
                url="/skills"
            />
            <PageHeader eyebrow={t.nav.skills} title={t.skills.title} subtitle={t.skills.subtitle} />

            <section className="py-16">
                <div className="hairline md:grid-cols-2 lg:grid-cols-3">
                    {categories.map((category, i) => (
                        <div key={category} className="cell">
                            <Reveal delay={(i % 3) * 0.1}>
                                <p className="eyebrow">0{i + 1}</p>
                                <h2 className="mt-3 text-2xl font-medium">{category}</h2>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {skillsData
                                        .filter((skill) => skill.category === category)
                                        .map((skill) => (
                                            <span key={skill.name} className="tag cursor-default hover:border-iris hover:text-iris">
                                                {skill.name}
                                            </span>
                                        ))}
                                </div>
                            </Reveal>
                        </div>
                    ))}
                </div>
            </section>

            <Faq title={homeContent[language].faqTitle} items={pageFaqs[language].skills} />
        </div>
    )
}

export default Skills
