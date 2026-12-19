import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type NodeIcon = "browser" | "service" | "agent" | "brain" | "code";

function DiagramIcon({ type }: { type: NodeIcon }) {
    const paths: Record<NodeIcon, ReactNode> = {
        browser: <><rect x="2.5" y="4" width="19" height="16" rx="2" /><path d="M3 9h18M6 6.5h.01M9 6.5h.01M8 13l-2 2 2 2m8-4 2 2-2 2" /></>,
        service: <><rect x="3" y="3" width="18" height="7" rx="2" /><rect x="3" y="14" width="18" height="7" rx="2" /><path d="M7 6.5h.01M7 17.5h.01M11 6.5h7M11 17.5h7" /></>,
        agent: <><rect x="4" y="7" width="16" height="13" rx="3" /><path d="M12 3v4M2 12h2M20 12h2M8 12h.01M16 12h.01M9 16h6" /></>,
        brain: <><path d="M12 6v12M8 7l4 5 5-6M7 17l5-5 5 6" /><circle cx="7" cy="5" r="2.5" /><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="19" r="2.5" /><circle cx="18" cy="19" r="2.5" /><circle cx="12" cy="12" r="2" fill="#172c40" /></>,
        code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16" /></>,
    };

    return (
        <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {paths[type]}
        </g>
    );
}

type InterestNodeProps = {
    x: number;
    y: number;
    width: number;
    title: string;
    details: [string, string];
    icon: NodeIcon;
    accent?: boolean;
};

function InterestNode({ x, y, width, title, details, icon, accent = false }: InterestNodeProps) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <rect width={width} height="82" rx="12" fill={accent ? "#102a37" : "#101a2b"} stroke={accent ? "#22d3ee" : "#34465d"} strokeOpacity={0.9} />
            <rect x="12" y="16" width="32" height="32" rx="7" fill={accent ? "#164454" : "#172c40"} />
            <g transform="translate(16 20)" color="#67e8f9">
                <DiagramIcon type={icon} />
            </g>
            <text x="54" y="29" fill="#ecf4fd" fontSize="14.5" fontWeight="600">{title}</text>
            <text x="54" y="47" fill="#a8bbd1" fontSize="10.5" fontFamily="ui-monospace, monospace">{details[0]}</text>
            <text x="54" y="63" fill="#a8bbd1" fontSize="10.5" fontFamily="ui-monospace, monospace">{details[1]}</text>
        </g>
    );
}

// The connections describe complementary areas of expertise, not a deployed system.
const connections = [
    { d: "M124 112 V135 H201 V157", duration: 3.2, delay: 0.1 },
    { d: "M356 112 V135 H279 V157", duration: 3.4, delay: 1.1 },
    { d: "M201 239 V261 H124 V284", duration: 3.3, delay: 0.7 },
    { d: "M279 239 V261 H356 V284", duration: 3.5, delay: 1.7 },
    { d: "M228 71 H252", duration: 2.1, delay: 0.5 },
    { d: "M252 325 H228", duration: 2.3, delay: 1.3 },
];

function InterestConnection({ d, duration, delay, reduced }: { d: string; duration: number; delay: number; reduced: boolean }) {
    return (
        <g>
            <path d={d} stroke="#52758a" strokeOpacity=".78" strokeWidth="1.4" fill="none" strokeLinejoin="round" />
            {!reduced && (
                <circle r="2.7" fill="#67e8f9" opacity="0">
                    <animateMotion path={d} dur={`${duration}s`} begin={`${delay}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;0.95;0.95;0" keyTimes="0;0.18;0.82;1" dur={`${duration}s`} begin={`${delay}s`} repeatCount="indefinite" />
                </circle>
            )}
        </g>
    );
}

function EngineeringInterests({ reduced }: { reduced: boolean }) {
    return (
        <motion.figure
            initial={reduced ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: reduced ? 0 : 0.35 }}
            className="relative mx-auto w-full max-w-[500px] min-w-0"
        >
            <div aria-hidden="true" className="absolute -inset-8 rounded-[50%] bg-cyan-400/10 blur-[80px] pointer-events-none" />
            <div className="relative overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-950/85 shadow-2xl shadow-cyan-950/30">
                <div className="flex items-center gap-2.5 border-b border-slate-800 px-5 py-3.5">
                    <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,.5)]" />
                    <span className="text-xs font-mono tracking-wide text-slate-300">Engineering interests</span>
                </div>
                <svg
                    viewBox="0 0 480 396"
                    className="block h-auto w-full"
                    role="img"
                    aria-labelledby="hero-interests-title hero-interests-description"
                >
                    <title id="hero-interests-title">Connected engineering interests</title>
                    <desc id="hero-interests-description">Software engineering connects four complementary areas of interest: backend engineering with Java, Spring Boot, APIs and microservices; frontend development with Angular, React and TypeScript; agentic AI with Claude Code, agents, orchestration and reusable skills; and AI and machine learning with Python, PyTorch and computer vision. Frontend and backend are connected, as are agentic AI and machine learning.</desc>
                    <defs>
                        <pattern id="hero-diagram-dots" width="20" height="20" patternUnits="userSpaceOnUse">
                            <circle cx="1" cy="1" r=".7" fill="#52667c" opacity=".22" />
                        </pattern>
                        <radialGradient id="hero-interest-glow">
                            <stop stopColor="#0891b2" stopOpacity=".14" />
                            <stop offset="1" stopColor="#0891b2" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    <rect width="480" height="396" fill="url(#hero-diagram-dots)" />
                    <ellipse cx="240" cy="198" rx="180" ry="130" fill="url(#hero-interest-glow)" />
                    {connections.map((connection) => <InterestConnection key={connection.d} {...connection} reduced={reduced} />)}
                    <InterestNode x={20} y={30} width={208} title="Backend" details={["Java · Spring Boot", "APIs · Microservices"]} icon="service" />
                    <InterestNode x={252} y={30} width={208} title="Frontend" details={["Angular · React", "TypeScript · UI"]} icon="browser" />
                    <InterestNode x={120} y={157} width={240} title="Software Engineering" details={["Design · Build", "Architect · Automate"]} icon="code" accent />
                    <InterestNode x={20} y={284} width={208} title="Agentic AI" details={["Claude Code · Agents", "Orchestration · Skills"]} icon="agent" />
                    <InterestNode x={252} y={284} width={208} title="AI / ML" details={["Python · PyTorch", "ML · Computer Vision"]} icon="brain" />
                </svg>
            </div>
        </motion.figure>
    );
}

const fadeUp = (delay: number, reduced: boolean) => ({
    initial: reduced ? false as const : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : 0.6, delay: reduced ? 0 : delay },
});

export default function Hero() {
    const reduced = Boolean(useReducedMotion());

    return (
        <section className="relative isolate overflow-hidden min-h-svh flex items-center">
            <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none"
                style={{
                    background: "radial-gradient(ellipse at 82% 45%, rgba(8,145,178,.12), transparent 49%), radial-gradient(ellipse at 9% 12%, rgba(14,116,144,.06), transparent 44%)",
                }}
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none opacity-30"
                style={{
                    backgroundImage: "linear-gradient(rgba(71,85,105,.24) 1px, transparent 1px), linear-gradient(90deg, rgba(71,85,105,.24) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                    maskImage: "radial-gradient(ellipse at 77% 48%, black 0%, transparent 76%)",
                }}
            />
            <div className="relative mx-auto grid w-full max-w-6xl min-w-0 items-center gap-14 px-6 pb-24 pt-28 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)] lg:gap-10 lg:py-28">
                <div className="min-w-0">
                    <motion.p {...fadeUp(0.1, reduced)} className="mb-5 flex items-center gap-3 text-sm font-mono text-cyan-400">
                        <span aria-hidden="true" className="h-px w-8 bg-cyan-400/70" />
                        Hi, my name is
                    </motion.p>
                    <motion.h1 {...fadeUp(0.2, reduced)} className="mb-4 text-5xl font-bold tracking-tight text-white sm:text-6xl xl:text-7xl">
                        Vasile Breban.
                    </motion.h1>
                    <motion.h2 {...fadeUp(0.3, reduced)} className="mb-7 max-w-xl text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.14] tracking-tight text-slate-400">
                        Software Engineer &amp; Computer Science Student.
                    </motion.h2>
                    <motion.p {...fadeUp(0.4, reduced)} className="mb-9 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
                        Junior Backend Developer at{" "}
                        <span className="text-cyan-400 font-medium">NextTech</span>{" "}
                        and fourth-year Computer Science student at{" "}
                        <span className="text-white font-medium">UTCN Cluj-Napoca</span>.
                        Focused on backend engineering, distributed systems, and building
                        reliable, maintainable software.
                    </motion.p>
                    <motion.div {...fadeUp(0.5, reduced)} className="flex flex-wrap items-center gap-3 sm:gap-4">
                        <a href="#projects" className="group inline-flex items-center gap-3 rounded-md bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400">
                            View my work
                            <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
                        </a>
                        <a href="#contact" className="rounded-md border border-slate-600 px-5 py-3 font-semibold text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400">
                            Get in touch
                        </a>
                        <div className="flex items-center gap-2 sm:ml-1">
                            <a href="https://github.com/vasibreban27" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-md p-2.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400">
                                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" /></svg>
                            </a>
                            <a href="https://www.linkedin.com/in/vasile-breban/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-md p-2.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400">
                                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7m0-10h.01M12 17v-7m0 3a3 3 0 0 1 6 0v4"/></svg>
                            </a>
                        </div>
                    </motion.div>
                </div>
                <EngineeringInterests reduced={reduced} />
            </div>
            <a href="#about" aria-label="Scroll to About Me" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-md p-2 font-mono text-xs text-slate-500 transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400 lg:flex">
                Scroll to explore
                <motion.svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" animate={reduced ? {} : { y: [0, 4, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
                    <path d="M12 5v14m-6-6 6 6 6-6" />
                </motion.svg>
            </a>
        </section>
    );
}
