import { motion } from "framer-motion";
import { projects } from "../data/projects";

export default function About() {
    return (
        <section id="about" className="py-32 px-6 max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
            >
                <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-4">
                    <span className="text-cyan-400 font-mono text-xl">01.</span>
                    About Me
                    <span className="flex-1 h-px bg-gray-800 ml-4" />
                </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="space-y-4 text-gray-400 text-lg leading-relaxed"
                >
                    <p>
                        I'm a Software Engineer and fourth-year Computer Science student at the{" "}
                        <span className="text-white font-medium">
                            Technical University of Cluj-Napoca
                        </span>
                        , currently working as a Junior Backend Developer at{" "}
                        <span className="text-cyan-400 font-medium">NextTech</span>.
                    </p>
                    <p>
                        My primary focus is{" "}
                        <span className="text-cyan-400">backend engineering, software architecture, and distributed systems</span>.
                        I work with Java, Spring Boot, PostgreSQL, and Docker, emphasizing
                        maintainable code, automated testing, and reliable application design.
                    </p>
                    <p>
                        My background also includes full-stack development with{" "}
                        <span className="text-cyan-400">React, TypeScript, Laravel, and Node.js</span>,
                        supported by industry experience and collaborative academic projects.
                        I've also worked on computer vision, machine learning, and FPGA-based systems.
                    </p>
                    <p>
                        My bachelor's thesis explores{" "}
                        <span className="text-cyan-400 font-medium">Bayesian portfolio optimization</span>.
                        I'm also interested in agentic AI, multi-agent development workflows,
                        and AI-assisted software engineering.
                    </p>
                </motion.div>

                {/* Stats / highlights */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-2 gap-4"
                >
                    {[
                        { value: String(projects.length), label: "Portfolio projects" },
                        { value: "2", label: "Companies worked with" },
                        { value: "4th", label: "Year @ UTCN" },
                        { value: "48h", label: "Hackathon experience" },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="border border-gray-800 rounded-sm p-6 hover:border-cyan-400/50 transition-colors duration-300 group"
                        >
                            <p className="text-4xl font-bold text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                                {stat.value}
                            </p>
                            <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
