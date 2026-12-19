import { motion } from "framer-motion";

const experiences = [
    {
        role: "Junior Backend Developer",
        company: "NextTech",
        period: "November 2026 – Present",
        points: [
            "Develop backend functionality using Java and Spring Boot, translating business requirements into REST APIs and maintainable service-layer logic.",
            "Contribute to frontend development with Angular and TypeScript, integrating user interfaces with backend REST APIs.",
            "Implement data persistence, validation, and relational database changes using Spring Data JPA, PostgreSQL, and Flyway.",
            "Write and maintain automated tests for business rules and API behavior, with a focus on reliability and regression prevention.",
            "Collaborate through feature branches, pull requests, code reviews, and iterative development in a team environment.",
            "Use AI-assisted development workflows with Claude Code, reusable agent skills, and coordinated coding agents to support implementation, debugging, and code review.",
        ],
        tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Flyway", "Docker", "Angular", "TypeScript", "Claude Code", "AI Agents", "Agent Orchestration", "Git"]
    },
    {
        role: "Java Development Intern",
        company: "NextTech",
        period: "September 2026 – October 2026",
        points: [
            "Developed two backend projects during the Java internship: Ticket Tracker and Timesheets Service.",
            "Applied Java and Spring Boot to backend application development, focusing on structured business logic and REST API design.",
            "Practiced relational data modeling, persistence, validation, and automated testing through hands-on project work.",
            "Strengthened collaborative development skills through Git-based workflows, technical feedback, and iterative implementation.",
        ],
        tags: ["Java", "Spring Boot", "REST APIs", "SQL", "Automated Testing", "Git"]
    },
    {
        role: "Software Development Intern",
        company: "Holisun",
        period: "July 2026 – August 2026",
        points: [
            "Contributed to BFMS, a billing and financial management platform, applying MVC architecture, relational database design, and full-stack development practices.",
            "Collaborated in an eight-person team, using Jira and a Kanban workflow to organize modules, track implementation tasks, and prepare the final project demonstration.",
            "Developed Laravel and Blade features for fiscal-data validation, multi-company authorization, payments, and PDF/Excel financial reports backed by a relational MySQL database.",
            "Improved application usability through responsive Blade components, queued email notifications, repeatable seed data, automated tests, and clearer validation feedback.",
        ],
        tags: ["PHP", "Laravel", "Blade", "MySQL", "Jira", "Kanban"]
    },
    {
        role: "Full-Stack Development Bootcamp",
        company: "Betfair Romania Development",
        period: "March 2026 – May 2026",
        points: [
            "Selected participant in a competitive full-stack bootcamp focused on modern web development and full-stack application architecture.",
            "Built interactive frontend applications using React, TypeScript, JavaScript, HTML, and CSS, with emphasis on reusable components and responsive design.",
            "Developed backend functionality with Node.js and Express, including REST API routing, request handling, and integration with frontend applications.",
            "Worked with PostgreSQL in containerized development environments using Docker and Podman, practicing database setup and local service management.",
            "Applied modern development practices including Git version control, API communication, form handling, validation, and structured project organization.",
        ],
        tags: ["React", "Node.js", "Express", "TypeScript", "Docker & Podman", "PostgreSQL"]
    },

];

export default function Experience() {
    return (
        <section id="experience" className="py-32 px-6 max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
            >
                <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-4">
                    <span className="text-cyan-400 font-mono text-xl">02.</span>
                    Experience
                    <span className="flex-1 h-px bg-gray-800 ml-4" />
                </h2>
            </motion.div>

            <div className="space-y-6">
                {experiences.map((exp, i) => (
                    <motion.div
                        key={`${exp.company}-${exp.role}`}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="border border-gray-800 rounded-sm p-8 hover:border-cyan-400/40 transition-all duration-300 group relative overflow-hidden"
                    >
                        {/* Glow on hover */}
                        <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/[0.03] transition-all duration-300" />

                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                            <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
                            <span className="text-cyan-400 font-mono text-sm mt-1 md:mt-0">
                {exp.period}
              </span>
                        </div>

                        <p className="text-cyan-400/70 font-medium mb-6">{exp.company}</p>

                        <ul className="space-y-3 mb-6">
                            {exp.points.map((point, j) => (
                                <li key={j} className="flex gap-3 text-gray-400">
                                    <span className="text-cyan-400 mt-1 shrink-0">▹</span>
                                    {point}
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-wrap gap-2">
                            {exp.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="bg-cyan-400/10 text-cyan-400 text-xs font-mono px-3 py-1 rounded-sm"
                                >
                  {tag}
                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
