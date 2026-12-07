import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import Hero from "@/sections/Hero"
import SEO from "@/components/SEO"
import { seoKeywords } from "@/data/seo"
import { Reveal } from "@/components/motion"
import { useLanguage } from "@/context/LanguageContext"
import Faq from "@/sections/Faq"
import { homeContent } from "@/data/home"
import { experienceData } from "@/data/experience"
import { projectsData } from "@/data/projects"
import { topicsData } from "@/data/topics"

const SectionHead = ({ title, to, link }: { title: string; to: string; link: string }) => (
    <Reveal className="shell flex flex-wrap items-end justify-between gap-4 pb-10">
        <h2 className="text-3xl font-medium md:text-5xl">{title}</h2>
        <Link to={to} className="inline-flex items-center gap-2 text-sm font-medium text-iris hover:underline">
            {link} <ArrowRight className="h-4 w-4" />
        </Link>
    </Reveal>
)

const Home = () => {
    const { t, language } = useLanguage()
    const content = homeContent[language]

    const steps = [
        { to: "/about", title: t.about.title, text: t.about.subtitle },
        { to: "/experience", title: t.experience.title, text: t.experience.subtitle },
        { to: "/projects", title: t.projects.title, text: t.projects.subtitle },
    ]

    return (
        <div className="flex flex-col">
            <SEO
                title="Full Stack Developer"
                description="Senior Software Development Engineer specializing in Full Stack Development with React, Angular, Node.js, and Java Spring Boot."
                keywords={seoKeywords.home}
            />
            <Hero />

            <section className="pt-20">
                <Reveal className="shell pb-10">
                    <h2 className="text-3xl font-medium md:text-5xl">{content.servicesTitle}</h2>
                    <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{content.servicesText}</p>
                </Reveal>
                <div className="hairline md:grid-cols-2 xl:grid-cols-4">
                    {content.services.map((service, i) => (
                        <Link key={service.title} to="/skills" className="cell group">
                            <Reveal delay={i * 0.08}>
                                <p className="eyebrow">0{i + 1}</p>
                                <h3 className="mt-6 text-2xl font-medium group-hover:text-iris">{service.title}</h3>
                                <p className="mt-3 text-muted-foreground">{service.text}</p>
                            </Reveal>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="py-20">
                <div className="hairline md:grid-cols-3">
                    {steps.map((step, i) => (
                        <Link key={step.to} to={step.to} className="cell group">
                            <Reveal delay={i * 0.1}>
                                <span className="inline-flex h-8 w-8 items-center justify-center bg-iris font-medium text-white">{i + 1}</span>
                                <h2 className="mt-6 text-2xl font-medium md:text-3xl">{step.title}</h2>
                                <p className="mt-3 text-muted-foreground">{step.text}</p>
                                <ArrowRight className="mt-10 h-5 w-5 text-iris transition-transform duration-300 group-hover:translate-x-2" />
                            </Reveal>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="border-t py-20">
                <SectionHead title={content.experienceTitle} to="/experience" link={content.viewAll} />
                <div className="border-t">
                    {experienceData[language].map((job) => (
                        <Link key={job.id} to="/experience" className="shell group grid gap-2 border-b py-6 transition-colors hover:bg-muted md:grid-cols-[1fr_1.5fr_1.5fr_auto] md:items-center">
                            <span className="font-mono text-xs uppercase text-iris">{job.date}</span>
                            <h3 className="text-xl font-medium">{job.role}</h3>
                            <span className="text-muted-foreground">{job.company}, {job.location}</span>
                            <ArrowRight className="hidden h-5 w-5 text-iris transition-transform group-hover:translate-x-2 md:block" />
                        </Link>
                    ))}
                </div>
            </section>

            <section className="border-t py-20">
                <SectionHead title={content.projectsTitle} to="/projects" link={content.viewAll} />
                <div className="shell grid gap-6 md:grid-cols-3">
                    {projectsData[language].slice(0, 3).map((project, i) => (
                        <Reveal key={project.id} delay={i * 0.1} className="h-full">
                            <Link to={`/projects/${project.id}`} className="group flex h-full flex-col overflow-hidden rounded border transition-colors hover:border-iris">
                                <div className="aspect-video overflow-hidden">
                                    <img src={project.image} alt={project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-medium">{project.title}</h3>
                                    <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
                                </div>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="border-t pt-20">
                <SectionHead title={content.articlesTitle} to="/about" link={content.viewAll} />
                <div className="hairline border-b-0 md:grid-cols-3">
                    {topicsData.map((topic, i) => (
                        <Link key={topic.id} to={`/about/topic/${topic.id}`} className="cell group">
                            <Reveal delay={i * 0.1}>
                                <p className="eyebrow">{topic.category} · {topic.date}</p>
                                <h3 className="mt-4 text-xl font-medium group-hover:text-iris">{topic.title}</h3>
                                <p className="mt-3 text-sm text-muted-foreground">{topic.description}</p>
                            </Reveal>
                        </Link>
                    ))}
                </div>
            </section>

            <Faq title={content.faqTitle} items={content.faqs} />

            <section className="border-t bg-gradient-to-br from-transparent to-iris/20">
                <Reveal className="shell py-20 md:py-28">
                    <h2 className="text-4xl font-medium md:text-6xl">{t.contact.title}</h2>
                    <p className="mt-4 text-lg text-muted-foreground">{t.contact.subtitle}</p>
                    <Link to="/contact" className="btn btn-solid mt-8">
                        {t.hero.contactBtn} <ArrowRight className="h-4 w-4" />
                    </Link>
                </Reveal>
            </section>
        </div>
    )
}

export default Home
