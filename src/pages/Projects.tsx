import { useState } from "react"
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { projectsData } from "@/data/projects"
import { ExternalLink, Github } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import SEO from "@/components/SEO"
import Faq from "@/sections/Faq"
import { homeContent } from "@/data/home"
import { pageFaqs } from "@/data/faqs"
import { seoKeywords } from "@/data/seo"
import { PageHeader } from "@/components/motion"

type Filter = "All" | "Full Stack" | "Frontend" | "Backend"

const categories: Filter[] = ["All", "Full Stack", "Frontend", "Backend"]

const Projects = () => {
    const { t, language } = useLanguage()
    const [filter, setFilter] = useState<Filter>("All")

    const projects = projectsData[language]

    const filteredProjects = projects.filter(
        (project) => filter === "All" || project.category === filter
    )

    return (
        <div>
            <SEO
                title="Projects"
                description="Projects by Shivam Kumar across healthcare, pharma R&D, government accounting and project monitoring, built with Angular, React, Node.js and Spring Boot."
                keywords={seoKeywords.projects}
                url="/projects"
            />
            <PageHeader eyebrow={t.nav.projects} title={t.projects.title} subtitle={t.projects.subtitle} />

            <div className="shell flex flex-wrap gap-2 py-8">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setFilter(category)}
                        className={`relative rounded-[2px] border px-4 py-2 text-sm font-medium transition-colors ${filter === category ? "border-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
                    >
                        {filter === category && <motion.span layoutId="filter-pill" className="absolute inset-0 bg-primary" transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} />}
                        <span className="relative">{category}</span>
                    </button>
                ))}
            </div>

            <motion.div
                className="shell grid gap-6 pb-20 md:grid-cols-2 lg:grid-cols-3"
                layout
            >
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project) => (
                        <motion.div
                            key={project.id}
                            layout
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -6 }}
                            exit={{ opacity: 0, y: 12 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="rounded border bg-card text-card-foreground overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-300 hover:border-iris hover:shadow-[0_24px_60px_-30px_hsl(var(--iris)/0.6)] group"
                        >
                            <Link to={`/projects/${project.id}`} className="block relative aspect-video overflow-hidden cursor-pointer">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <span className="text-white font-medium px-4 py-2 border border-white/30 rounded-[2px] backdrop-blur-sm">
                                        View Details
                                    </span>
                                </div>
                            </Link>
                            <div className="p-6 flex-1 flex flex-col">
                                <Link to={`/projects/${project.id}`} className="hover:underline">
                                    <h3 className="text-xl font-medium mb-2">{project.title}</h3>
                                </Link>
                                <p className="text-muted-foreground text-sm mb-4 flex-1">{project.description}</p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="tag">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-4 mt-auto">
                                    {project.demoUrl && (
                                        <a
                                            href={project.demoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center text-sm font-medium text-primary hover:underline"
                                        >
                                            <ExternalLink className="mr-2 h-4 w-4" /> {t.projects.demo}
                                        </a>
                                    )}
                                    {project.repoUrl && (
                                        <a
                                            href={project.repoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            <Github className="mr-2 h-4 w-4" /> {t.projects.code}
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            <Faq title={homeContent[language].faqTitle} items={pageFaqs[language].projects} />
        </div>
    )
}

export default Projects
