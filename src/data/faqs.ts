// FAQs for the inner pages. Lists are built from the site's data, so they stay in step with it.
import { skillsData, type Skill } from "@/data/skills"
import { experienceData } from "@/data/experience"
import { projectsData, type Project } from "@/data/projects"
import type { Topic } from "@/data/topics"
import type { Language } from "@/data/translations"

type FaqItem = { q: string; a: string }
type PageKey = "about" | "skills" | "experience" | "projects" | "contact"

const skills = (category: Skill["category"]) =>
    skillsData.filter((s) => s.category === category).map((s) => s.name).join(", ")

const jobs = experienceData.en
const current = jobs[0]
const projectNames = projectsData.en.map((p) => p.title).join(", ")
const withTag = (tag: string) =>
    projectsData.en.filter((p) => p.tags.includes(tag)).map((p) => p.title).join(", ")

const en: Record<PageKey, FaqItem[]> = {
    about: [
        { q: "What is Shivam's highest education?", a: "Shivam is pursuing a Master of Science in Artificial Intelligence and Cyber Security at the Indian Institute of Technology, Patna (December 2025 to December 2027)." },
        { q: "Where did Shivam complete graduation?", a: "Shivam completed a B.Tech in Computer Science & Engineering at Rajiv Gandhi Proudyogiki Vishwavidyalaya, Bhopal (August 2018 to July 2022)." },
        { q: "What is Shivam's current role?", a: `${current.role} at ${current.company}, ${current.location} (${current.date}).` },
        { q: "What are Shivam's key strengths?", a: "End-to-end ownership, code quality, performance and maintainability, on a foundation of data structures, algorithms and system design." },
        { q: "Does Shivam write articles or research?", a: "Yes. The Research & Insights section on the About page has articles on frontend architecture, AI in healthcare and the JavaScript ecosystem." },
    ],
    skills: [
        { q: "Which programming languages does Shivam know?", a: skills("Languages") + "." },
        { q: "Which frontend technologies does Shivam use?", a: skills("Frontend") + "." },
        { q: "Which backend technologies does Shivam use?", a: skills("Backend") + "." },
        { q: "Which databases does Shivam work with?", a: skills("Databases") + "." },
        { q: "Which development tools and practices does Shivam use?", a: `${skills("Tools")}, ${skills("Other")}.` },
    ],
    experience: [
        { q: "When did Shivam start working professionally?", a: "In June 2022." },
        { q: "Where does Shivam currently work?", a: `At ${current.company}, ${current.location}, as ${current.role} (${current.date}).` },
        { q: "Which companies has Shivam worked for?", a: jobs.map((j) => `${j.company} (${j.date})`).join("; ") + "." },
        { q: "In which cities has Shivam worked?", a: jobs.map((j) => j.location).join("; ") + "." },
    ],
    projects: [
        { q: "Which projects has Shivam worked on?", a: projectNames + "." },
        { q: "Which projects use Angular?", a: withTag("Angular") + "." },
        { q: "Which projects use Java Spring Boot?", a: withTag("Java Spring Boot") + "." },
        { q: "How can I see the details of a project?", a: "Select any project card to see its overview, responsibilities and the technologies used." },
    ],
    contact: [
        { q: "How can I contact Shivam?", a: "Email shivamstm01@gmail.com, call +91 6201763368, or use the form on this page." },
        { q: "Where is Shivam located?", a: "The contact location is Sitamarhi, Bihar." },
        { q: "How does the contact form work?", a: "It opens a Gmail draft with your message filled in. Press Send in Gmail to deliver it." },
        { q: "What can I get in touch about?", a: "New projects, creative ideas and opportunities." },
    ],
}

const hi: Record<PageKey, FaqItem[]> = {
    about: [
        { q: "शिवम की सबसे ऊँची पढ़ाई क्या है?", a: "शिवम IIT पटना से आर्टिफिशियल इंटेलिजेंस और साइबर सिक्योरिटी में M.Sc. कर रहे हैं (दिसंबर 2025 से दिसंबर 2027)।" },
        { q: "शिवम ने ग्रेजुएशन कहाँ से किया?", a: "राजीव गांधी प्रौद्योगिकी विश्वविद्यालय, भोपाल से कंप्यूटर साइंस एंड इंजीनियरिंग में B.Tech (अगस्त 2018 से जुलाई 2022)।" },
        { q: "शिवम अभी किस पद पर हैं?", a: `${current.company} में ${current.role} (${current.date})।` },
        { q: "शिवम की मुख्य खूबियाँ क्या हैं?", a: "एंड-टू-एंड ज़िम्मेदारी, कोड क्वालिटी, परफॉर्मेंस और मेंटेनेबिलिटी, साथ में डेटा स्ट्रक्चर, एल्गोरिदम और सिस्टम डिज़ाइन की मज़बूत नींव।" },
        { q: "क्या शिवम लेख या रिसर्च लिखते हैं?", a: "हाँ। About पेज के Research & Insights हिस्से में फ्रंटएंड आर्किटेक्चर, हेल्थकेयर में AI और JavaScript इकोसिस्टम पर लेख हैं।" },
    ],
    skills: [
        { q: "शिवम कौन-सी प्रोग्रामिंग भाषाएँ जानते हैं?", a: skills("Languages") + "।" },
        { q: "शिवम कौन-सी फ्रंटएंड टेक्नोलॉजी इस्तेमाल करते हैं?", a: skills("Frontend") + "।" },
        { q: "शिवम कौन-सी बैकएंड टेक्नोलॉजी इस्तेमाल करते हैं?", a: skills("Backend") + "।" },
        { q: "शिवम किन डेटाबेस पर काम करते हैं?", a: skills("Databases") + "।" },
        { q: "शिवम कौन-से टूल और तरीके इस्तेमाल करते हैं?", a: `${skills("Tools")}, ${skills("Other")}।` },
    ],
    experience: [
        { q: "शिवम ने काम करना कब शुरू किया?", a: "जून 2022 में।" },
        { q: "शिवम अभी कहाँ काम करते हैं?", a: `${current.company} में ${current.role} के पद पर (${current.date})।` },
        { q: "शिवम ने किन कंपनियों में काम किया है?", a: jobs.map((j) => `${j.company} (${j.date})`).join("; ") + "।" },
        { q: "शिवम ने किन शहरों में काम किया है?", a: jobs.map((j) => j.location).join("; ") + "।" },
    ],
    projects: [
        { q: "शिवम ने किन प्रोजेक्ट्स पर काम किया है?", a: projectNames + "।" },
        { q: "किन प्रोजेक्ट्स में Angular इस्तेमाल हुआ है?", a: withTag("Angular") + "।" },
        { q: "किन प्रोजेक्ट्स में Java Spring Boot इस्तेमाल हुआ है?", a: withTag("Java Spring Boot") + "।" },
        { q: "किसी प्रोजेक्ट की पूरी जानकारी कैसे देखें?", a: "किसी भी प्रोजेक्ट कार्ड पर क्लिक करें; वहाँ ओवरव्यू, ज़िम्मेदारियाँ और टेक्नोलॉजी दिखेंगी।" },
    ],
    contact: [
        { q: "शिवम से संपर्क कैसे करें?", a: "shivamstm01@gmail.com पर ईमेल करें, +91 6201763368 पर कॉल करें, या इस पेज का फॉर्म भरें।" },
        { q: "शिवम कहाँ से हैं?", a: "संपर्क का पता सीतामढ़ी, बिहार है।" },
        { q: "कॉन्टैक्ट फॉर्म कैसे काम करता है?", a: "यह आपका संदेश भरा हुआ Gmail ड्राफ्ट खोलता है। भेजने के लिए Gmail में Send दबाएँ।" },
        { q: "किस बारे में संपर्क कर सकते हैं?", a: "नए प्रोजेक्ट्स, क्रिएटिव आइडिया और अवसरों के बारे में।" },
    ],
}

// Marathi and Bhojpuri show the English text until translations are written
export const pageFaqs = { en, hi, mr: en, bh: en }

export const projectFaqs = (project: Project, language: Language): FaqItem[] => {
    const isHindi = language === "hi"
    const tags = project.tags.join(", ")
    const items: FaqItem[] = [
        { q: isHindi ? `${project.title} क्या है?` : `What is ${project.title}?`, a: project.description },
        { q: isHindi ? "इसमें कौन-सी टेक्नोलॉजी इस्तेमाल हुई है?" : "Which technologies were used?", a: tags + (isHindi ? "।" : ".") },
        { q: isHindi ? "यह किस श्रेणी का प्रोजेक्ट है?" : "What type of project is it?", a: project.category },
        { q: isHindi ? "इस प्रोजेक्ट में शिवम की क्या ज़िम्मेदारी थी?" : "What was Shivam responsible for?", a: project.responsibilities.slice(0, 3).join(" ") },
    ]
    if (project.features) {
        items.push({ q: isHindi ? "इसके मुख्य फीचर क्या हैं?" : "What are its key features?", a: project.features.map((f) => f.title).join(", ") + (isHindi ? "।" : ".") })
    }
    return items
}

// Articles are written in English only
export const topicFaqs = (topic: Topic): FaqItem[] => {
    const items: FaqItem[] = [
        { q: `What is "${topic.title}" about?`, a: topic.description },
        { q: "When was it published?", a: `${topic.date}, under ${topic.category}.` },
    ]
    const headings = topic.sections?.filter((s) => s.type === "heading").map((s) => s.content as string)
    if (headings?.length) items.push({ q: "What does it cover?", a: headings.join(", ") + "." })
    if (topic.tags?.length) items.push({ q: "Which topics is it related to?", a: topic.tags.join(", ") + "." })
    return items
}
