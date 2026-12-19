import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type NodeIcon = "browser" | "gateway" | "service" | "database" | "queue" | "agent" | "skills";

function DiagramIcon({ type }: { type: NodeIcon }) {
    const paths: Record<NodeIcon, ReactNode> = {
        browser: <><rect x="2.5" y="4" width="19" height="16" rx="2" /><path d="M3 9h18M6 6.5h.01M9 6.5h.01" /></>,
        gateway: <><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4" /><rect x="2" y="3" width="20" height="18" rx="3" /></>,
        service: <><rect x="3" y="3" width="18" height="7" rx="2" /><rect x="3" y="14" width="18" height="7" rx="2" /><path d="M7 6.5h.01M7 17.5h.01M11 6.5h7M11 17.5h7" /></>,
        database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
        queue: <><rect x="2.5" y="5" width="5" height="14" rx="1" /><rect x="9.5" y="5" width="5" height="14" rx="1" /><rect x="16.5" y="5" width="5" height="14" rx="1" /></>,
        agent: <><rect x="4" y="7" width="16" height="13" rx="3" /><path d="M12 3v4M2 12h2M20 12h2M8 12h.01M16 12h.01M9 16h6" /></>,
        skills: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="m8 9 2 2 5-5M8 15h8M8 18h5" /></>,
    };

    return (
        <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {paths[type]}
        </g>
    );
}

type ArchitectureNodeProps = {
    x: number;
    y: number;
    width: number;
    title: string;
    subtitle: string;
    icon: NodeIcon;
    accent?: boolean;
};

function ArchitectureNode({ x, y, width, title, subtitle, icon, accent = false }: ArchitectureNodeProps) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <rect width={width} height="62" rx="11" fill={accent ? "#102a37" : "#101a2b"} stroke={accent ? "#22d3ee" : "#34465d"} strokeOpacity={accent ? 0.8 : 0.9} />
            <rect x="12" y="15" width="32" height="32" rx="7" fill={accent ? "#164454" : "#172c40"} />
            <g transform="translate(16 19)" color="#67e8f9">
                <DiagramIcon type={icon} />
            </g>
            <text x="54" y="26" fill="#ecf4fd" fontSize="13.5" fontWeight="600">{title}</text>
            <text x="54" y="43" fill="#9caec6" fontSize="10.5" fontFamily="ui-monospace, monospace">{subtitle}</text>
        </g>
    );
}

const flows = [
    { points: [[240, 100], [240, 125]], duration: 1.65, delay: 0 },
    { points: [[240, 187], [240, 201], [130, 201], [130, 217]], duration: 2.6, delay: 0.3 },
    { points: [[240, 187], [240, 201], [350, 201], [350, 217]], duration: 2.6, delay: 1.2 },
    { points: [[130, 279], [130, 301]], duration: 1.6, delay: 0.8 },
    { points: [[350, 279], [350, 301]], duration: 1.7, delay: 1.1 },
];

function DataFlow({ points, duration, delay, reduced }: { points: number[][]; duration: number; delay: number; reduced: boolean }) {
    const xs = points.map(([x]) => x);
    const ys = points.map(([, y]) => y);
    const d = points.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ");

    return (
        <g>
            <path d={d} stroke="#52758a" strokeOpacity=".64" strokeWidth="1.4" fill="none" strokeLinejoin="round" />
            {!reduced && (
                <motion.circle
                    r="3"
                    fill="#67e8f9"
                    initial={{ cx: xs[0], cy: ys[0], opacity: 0 }}
                    animate={{ cx: xs, cy: ys, opacity: [0, 1, 1, 0] }}
                    transition={{ duration, delay, ease: "linear", repeat: Infinity, repeatDelay: 0.65 }}
                />
            )}
        </g>
    );
}

function ArchitectureIllustration({ reduced }: { reduced: boolean }) {
    return (
        <motion.figure
            initial={reduced ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: reduced ? 0 : 0.35 }}
            className="relative mx-auto w-full max-w-[500px] min-w-0"
        >
            <div aria-hidden="true" className="absolute -inset-8 rounded-[50%] bg-cyan-400/10 blur-[80px] pointer-events-none" />
            <div className="relative overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-950/85 shadow-2xl shadow-cyan-950/30">
                <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                        <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,.5)]" />
                        <span className="text-xs font-mono tracking-wide text-slate-300">Distributed systems</span>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-slate-500">Architecture</span>
                </div>
                <svg
                    viewBox="0 0 480 455"
                    className="block h-auto w-full"
                    role="img"
                    aria-labelledby="hero-architecture-title hero-architecture-description"
                >
                    <title id="hero-architecture-title">Distributed systems and agentic engineering</title>
                    <desc id="hero-architecture-description">Conceptual frontend and gateway connected to backend services, monitoring, PostgreSQL and RabbitMQ, with a separate AI-assisted development workflow using Claude Code, agents and reusable skills.</desc>
                    <defs>
                        <pattern id="hero-diagram-dots" width="20" height="20" patternUnits="userSpaceOnUse">
                            <circle cx="1" cy="1" r=".7" fill="#52667c" opacity=".22" />
                        </pattern>
                    </defs>
                    <rect width="480" height="455" fill="url(#hero-diagram-dots)" />
                    {flows.map((flow, i) => <DataFlow key={i} {...flow} reduced={reduced} />)}
                    <ArchitectureNode x={145} y={38} width={190} title="Frontend" subtitle="Angular / React" icon="browser" />
                    <ArchitectureNode x={145} y={125} width={190} title="API Gateway" subtitle="REST / Routing" icon="gateway" accent />
                    <ArchitectureNode x={35} y={217} width={190} title="Backend services" subtitle="Java / Spring Boot" icon="service" />
                    <ArchitectureNode x={255} y={217} width={190} title="Monitoring" subtitle="WebSockets" icon="service" />
                    <ArchitectureNode x={35} y={301} width={190} title="Data persistence" subtitle="PostgreSQL" icon="database" />
                    <ArchitectureNode x={255} y={301} width={190} title="Event messaging" subtitle="RabbitMQ" icon="queue" />

                    <path d="M36 383H444" stroke="#334155" strokeDasharray="3 5" />
                    <text x="35" y="402" fill="#9caec6" fontSize="10.5" fontFamily="ui-monospace, monospace" letterSpacing=".8">AI-ASSISTED DEVELOPMENT</text>
                    <rect x="35" y="413" width="410" height="30" rx="7" fill="#112735" stroke="#285266" />
                    <g transform="translate(47 419) scale(.72)" color="#67e8f9"><DiagramIcon type="agent" /></g>
                    <text x="68" y="432" fill="#d9f7fc" fontSize="11.5" fontWeight="600">Claude Code</text>
                    <path d="M145 428h25m-5-4 5 4-5 4" stroke="#64a5b6" fill="none" strokeWidth="1.2" strokeLinecap="round" />
                    <text x="181" y="432" fill="#d9f7fc" fontSize="11.5" fontWeight="600">Orchestrate agents</text>
                    <path d="M292 428h25m-5-4 5 4-5 4" stroke="#64a5b6" fill="none" strokeWidth="1.2" strokeLinecap="round" />
                    <g transform="translate(327 419) scale(.72)" color="#67e8f9"><DiagramIcon type="skills" /></g>
                    <text x="349" y="432" fill="#d9f7fc" fontSize="11.5" fontWeight="600">Agent skills</text>
                </svg>
            </div>
            <figcaption className="mt-3 text-center text-xs text-slate-500">Conceptual architecture · engineering focus</figcaption>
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
                <ArchitectureIllustration reduced={reduced} />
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
