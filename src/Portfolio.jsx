import React from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Globe,
  Code2,
  ExternalLink,
  Award,
  Briefcase,
  BookOpen,
  Layers,
  Download,
} from "lucide-react";

const CONTACT = {
  name: "Amit Kumar Kewot",
  role: "Software Development Engineer (SDE)",
  location: "Bangalore, India",
  phone: "+91 7002836460",
  email: "amitkewot59@gmail.com",
  linkedin: "https://www.linkedin.com/in/amit-kumar-bb20621b7",
  github: "https://github.com/goodchai0",
  leetcode: "https://leetcode.com/goodchai",
  codeforces: "https://codeforces.com/profile/goodchai0",
  resume: "/resume.pdf",
};

const SUMMARY =
  "Software Engineer with 850+ LeetCode and 1000+ CP challenges solved. Hands-on experience in backend, full‑stack development, microservices, and distributed systems. Skilled in REST APIs, event‑driven architectures, CI/CD pipelines, caching, and cloud deployment. Delivered measurable impact (40% AWS cost reduction; DB calls cut from 2.5M → 1K).";

const EXPERIENCE = [
  {
    company: "Tata Consultancy Services – Jaguar Land Rover Account",
    title: "System Engineer (PRIME Profile)",
    location: "Bangalore",
    period: "Jul 2024 – Present",
    bullets: [
      "Built scalable microservices in Node.js and Python for real-time telemetry, improving ingestion speed by 35% across automotive systems.",
      "Designed Kafka-based streaming architecture for ECU diagnostics, enabling near real-time fault detection with monitoring dashboards.",
      "Maintained and optimized CI/CD pipelines using Jenkins and GitHub Actions, cutting deployment time from hours to minutes.",
      "Tuned PostgreSQL queries and integrated Redis caching, halving API response times and reducing database calls by 90%+.",
      "Delivered ISO 26262-compliant REST APIs for high-concurrency automotive applications handling large payloads.",
      "Developed a Qt C++ desktop tool for sending signals to ECUs, enabling real-time validation of automotive features and reducing testing turnaround time.",
      "Built a Python-based flashing tool to automate ECU software flashing on rigs with logging, retries, and error recovery.",
      "Collaborated with cross-functional teams to define system requirements and implement features aligned with customer expectations.",
      "Implemented monitoring dashboards with Grafana and Prometheus for real-time health checks and anomaly detection.",
      "Refactored legacy codebase to improve maintainability, code coverage, and overall performance by 25%.",
    ],
  },
  {
    company: "IDYLL AI",
    title: "Software Developer Intern",
    location: "",
    period: "Jan 2024 – Jun 2024",
    bullets: [
      "Enhanced UI in React and Node.js, switching static images to dynamic video profiles for better engagement.",
      "Implemented video caching from AWS S3 with Redis, achieving 3× faster loads alongside AI-based content moderation.",
      "Optimized video streaming pipelines and integrated real-time analytics for content consumption patterns.",
      "Collaborated with AI engineers to embed predictive content recommendations using machine learning models.",
    ],
  },
  {
    company: "MIDAS Labs (IIIT-D)",
    title: "Software Developer Intern",
    location: "",
    period: "Aug 2023 – Jan 2024",
    bullets: [
      "Developed backend APIs and load-testing scripts for Audino; optimized large-file handling with in-house ML models.",
      "Built deployment automation for Kubernetes clusters for reliable scaling and performance under heavy traffic.",
      "Implemented authentication & authorization flows for microservices, securing sensitive data and API endpoints.",
    ],
  },
  {
    company: "Kyron (SIGSAIL)",
    title: "Software Developer Intern",
    location: "",
    period: "Dec 2022 – Aug 2023",
    bullets: [
      "Reduced database calls from 2.5M to 1K, cutting AWS costs by 40% while improving response times and maintainability.",
      "Built API performance benchmarking tools with regression detection to improve stability and release confidence.",
      "Collaborated on a predictive analytics module that reduced processing time of large datasets by 60%.",
    ],
  },
];

const PROJECTS = [
  {
    name: "CabShare",
    live: "https://cabshare.xyz",
    stack: ["MERN", "TypeScript"],
    description:
      "Real-time ride‑sharing platform with secure auth & in‑app chat; used by 100+ active users.",
  },
  {
    name: "Smart‑Menu",
    live: "https://smartmenu.onrender.com",
    stack: ["MERN", "Redux", "Socket.IO"],
    description:
      "SaaS restaurant system with QR ordering & scalable backend; adopted by 10+ restaurants in Kolkata.",
  },
  {
    name: "E‑Buy",
    live: "https://github.com/goodchai0/E-Commerce-site",
    stack: ["React", "Redux", "Node.js", "MongoDB"],
    description:
      "E‑commerce platform with admin inventory dashboard; built for reusability across stores.",
  },
  {
    name: "8‑Queens Visualizer",
    live: "https://github.com/goodchai0/8-queens-n-queens",
    stack: ["React", "Algorithms"],
    description: "Interactive visualization of the N‑Queens algorithm with step‑by‑step placement.",
  },
  {
    name: "Pro Manager",
    live: "https://pro-manager-9989.onrender.com/login",
    stack: ["React", "Node.js", "MongoDB", "TailwindCSS"],
    description:
      "Project management platform with team collaboration, task tracking, and analytics dashboards.",
  },
  {
    name: "Story-Timeline",
    live: "https://goodchai0-cuvette-final-evaluation.onrender.com/",
    stack: ["React", "Node.js", "MongoDB", "Express"],
    description:
      "Full-stack story timeline platform with secure user authentication, real-time grading, and analytics.",
  },
];

// EDUCATION, ACHIEVEMENTS, SKILLS remain the same
const EDUCATION = [
  {
    school: "Heritage Institute of Technology, Kolkata",
    degree:
      "B.Tech in Computer Science and Engineering with Specialization in Business Systems",
    meta: "CGPA: 9.01/10",
    years: "2020 – 2024",
  },
];

const ACHIEVEMENTS = [
  "3× Employee of the Month for exceptional contribution and performance.",
  "850+ LeetCode (≈1670 rating), 1000+ Competitive Programming problems solved.",
  "Presented ongoing research at the International Conference on Emerging Technologies (HBS & L.U., London).",
];

const SKILLS = [
  {
    cat: "Languages",
    items: ["C++", "Python", "Java", "JavaScript", "TypeScript", "Go"],
  },
  {
    cat: "Backend",
    items: ["Node.js", "Express", "REST APIs", "Microservices", "Kafka"],
  },
  { cat: "Frontend", items: ["React", "Redux", "HTML", "CSS", "Bootstrap", "MUI"] },
  { cat: "Databases", items: ["SQL", "MongoDB", "PostgreSQL", "Redis"] },
  { cat: "Cloud & DevOps", items: ["AWS (EC2, S3)", "Docker", "Jenkins", "CI/CD (GitHub Actions)"] },
  { cat: "Testing", items: ["Jest", "Mocha", "Cypress", "Cucumber", "Postman API"] },
  {
    cat: "CS Fundamentals",
    items: ["Data Structures", "Algorithms", "OS", "DBMS", "OOP", "System Design"],
  },
];

const Badge = ({ children }) => (
  <span className="inline-block rounded-full border px-3 py-1 text-sm leading-tight bg-blue-50 text-blue-600 hover:bg-blue-100 transition">
    {children}
  </span>
);

const Card = ({ children }) => (
  <motion.div
    className="rounded-2xl border p-5 shadow-sm hover:shadow-lg transition-shadow bg-white"
    whileHover={{ y: -5, scale: 1.02 }}
  >
    {children}
  </motion.div>
);

const Section = ({ id, icon: Icon, title, children }) => (
  <motion.section
    id={id}
    className="py-12"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
  >
    <div className="mb-6 flex items-center gap-3">
      {Icon && <Icon className="h-6 w-6 text-blue-600" />}
      <h2 className="text-2xl font-semibold">{title}</h2>
    </div>
    {children}
  </motion.section>
);

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 px-4">
      {/* HERO */}
      <header className="pt-10 pb-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl font-extrabold text-blue-600">
            {CONTACT.name}
          </h1>
          <p className="mt-1 text-lg">{CONTACT.role}</p>
          <p className="mt-1 inline-flex items-center gap-2 text-sm opacity-80 justify-center">
            <MapPin className="h-4 w-4" /> {CONTACT.location}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm">
            <a href={`tel:${CONTACT.phone}`} className="inline-flex items-center gap-2 underline">
              <Phone className="h-4 w-4" /> {CONTACT.phone}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 underline">
              <Mail className="h-4 w-4" /> {CONTACT.email}
            </a>
            <a href={CONTACT.portfolio} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline">
              <Globe className="h-4 w-4" /> Portfolio
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href={CONTACT.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline">
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a href={CONTACT.leetcode} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline">
              <Code2 className="h-4 w-4" /> LeetCode
            </a>
            <a href={CONTACT.codeforces} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline">
              <Code2 className="h-4 w-4" /> Codeforces
            </a>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <a
              href={CONTACT.resume}
              className="inline-flex items-center gap-2 rounded-2xl border px-4 py-2 shadow-sm hover:shadow-md"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-4 py-2 text-white shadow-sm hover:shadow-md"
            >
              <Mail className="h-4 w-4" /> Contact Me
            </a>
          </div>
        </motion.div>
      </header>

      {/* ABOUT */}
      <Section id="about" icon={BookOpen} title="About">
        <p className="leading-relaxed">{SUMMARY}</p>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience" icon={Briefcase} title="Experience">
        <div className="grid gap-4">
          {EXPERIENCE.map((exp) => (
            <Card key={exp.company + exp.period}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold">{exp.title}</h3>
                  <p className="text-sm opacity-80">{exp.company}</p>
                </div>
                <div className="text-sm opacity-70">{exp.period}</div>
              </div>
              <ul className="mt-3 list-disc pl-5 space-y-1">
                {exp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" icon={Layers} title="Projects">
        <div className="grid gap-4 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <Card key={p.name}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm opacity-80">{p.description}</p>
                </div>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm underline"
                >
                  Live <ExternalLink className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* EDUCATION */}
      <Section id="education" icon={BookOpen} title="Education">
        {EDUCATION.map((e) => (
          <Card key={e.school}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold">{e.school}</h3>
                <p className="text-sm opacity-80">{e.degree}</p>
              </div>
              <div className="text-sm opacity-70">{e.years}</div>
            </div>
            <div className="mt-2 text-sm">{e.meta}</div>
          </Card>
        ))}
      </Section>

      {/* ACHIEVEMENTS */}
      <Section id="achievements" icon={Award} title="Achievements">
        <ul className="list-disc pl-5 space-y-1">
          {ACHIEVEMENTS.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      </Section>

      {/* SKILLS */}
      <Section id="skills" icon={Code2} title="Skills">
        <div className="grid gap-4 md:grid-cols-2">
          {SKILLS.map((group) => (
            <Card key={group.cat}>
              <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide opacity-80">
                {group.cat}
              </h4>
              <div className="flex flex-wrap gap-2">
                {group.items.map((it) => (
                  <Badge key={it}>{it}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-sm opacity-70">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline">
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a href={CONTACT.leetcode} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline">
            <Code2 className="h-4 w-4" /> LeetCode
          </a>
          <a href={CONTACT.codeforces} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline">
            <Code2 className="h-4 w-4" /> Codeforces
          </a>
          <span>•</span>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-1 underline">
            <Mail className="h-4 w-4" /> {CONTACT.email}
          </a>
        </div>
        <div className="mt-3">© {new Date().getFullYear()} {CONTACT.name}</div>
      </footer>
    </div>
  );
}
