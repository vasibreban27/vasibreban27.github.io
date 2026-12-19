import type { PortfolioEntry, PortfolioKind } from "../data/projects";

function Arrow({ back = false }: { back?: boolean }) {
    return (
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d={back ? "M19 12H5m7-7-7 7 7 7" : "M5 12h14m-7-7 7 7-7 7"} />
        </svg>
    );
}

function DetailSection({ id, title, bullets }: { id: string; title: string; bullets: string[] }) {
    return (
        <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-slate-800 pt-7">
            <h2 id={`${id}-heading`} className="mb-5 text-2xl font-semibold tracking-tight text-white">{title}</h2>
            <ul className="space-y-4">
                {bullets.map(bullet => (
                    <li key={bullet} className="flex items-start gap-3 text-base leading-relaxed text-slate-300">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{bullet}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function PortfolioDetail({ entry, kind }: { entry: PortfolioEntry; kind: PortfolioKind }) {
    const parentLabel = kind === "projects" ? "Projects" : "Experience";
    const detailSections = entry.detailSections ?? [
        { id: "contributions", title: "What I worked on", bullets: entry.contributions ?? [] },
        { id: "implementation", title: "How it was implemented", bullets: entry.approach ?? [] },
        { id: "results", title: entry.status === "In development" || entry.status === "Current" ? "Progress & results" : "Results & outcomes", bullets: entry.outcomes ?? [] },
    ];

    return (
        <main className="relative isolate min-h-screen overflow-clip px-6 pb-20 pt-27 sm:pt-32">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_at_75%_5%,rgba(8,145,178,.12),transparent_65%)]" />
            <article className="mx-auto max-w-5xl">
                <a href={`#${kind}`} className="mb-8 inline-flex items-center gap-2 rounded text-sm font-medium text-cyan-400 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400">
                    <Arrow back /> Back to {parentLabel.toLowerCase()}
                </a>
                <header className="mb-9 border-b border-slate-800 pb-9">
                    <div className="mb-4 flex flex-wrap items-center gap-3 text-sm font-mono">
                        <span className="text-cyan-400">{entry.company ?? entry.category}</span>
                        {entry.period && <span className="text-slate-400">{entry.period}</span>}
                        {entry.status && <span className="rounded bg-cyan-400/10 px-2.5 py-1 text-xs text-cyan-300">{entry.status}</span>}
                    </div>
                    <h1 id="portfolio-detail-title" tabIndex={-1} className="max-w-4xl text-4xl font-bold tracking-tight text-white outline-none sm:text-5xl lg:text-6xl">{entry.title}</h1>
                    <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">{entry.overview}</p>
                    {entry.github && (
                        <a href={entry.github} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-md bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400">
                            View GitHub repository
                            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 5h6v6m0-6-9 9m7-1v6H5V7h6"/></svg>
                        </a>
                    )}
                </header>
                {entry.metrics && (
                    <dl className={`mb-9 grid gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 ${entry.metrics.length === 1 ? "" : entry.metrics.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                        {entry.metrics.map(metric => (
                            <div key={metric.label} className="flex flex-col-reverse gap-1 bg-slate-900 p-5">
                                <dt className="text-xs text-slate-400">{metric.label}</dt>
                                <dd className="text-2xl font-semibold tabular-nums text-cyan-300">{metric.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
                    <div className="min-w-0 space-y-9">
                        {detailSections.map(section => <DetailSection key={section.id} {...section} />)}
                    </div>
                    <aside className="space-y-6 lg:sticky lg:top-24" aria-label="Project or experience information">
                        <section className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
                            <h2 className="mb-4 text-sm font-semibold text-white">Technology stack</h2>
                            <div className="flex flex-wrap gap-2">
                                {entry.tags.map(tag => <span key={tag} className="rounded border border-slate-700 px-2 py-1 text-xs text-slate-300">{tag}</span>)}
                            </div>
                        </section>
                        {(Boolean(entry.links?.length) || entry.related) && (
                            <section className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
                                <h2 className="mb-4 text-sm font-semibold text-white">Related resources</h2>
                                <ul className="space-y-3">
                                    {entry.links?.map(link => <li key={link.href}><a className="text-sm leading-relaxed text-cyan-400 hover:text-cyan-200 hover:underline" href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a></li>)}
                                    {entry.related && <li><a className="text-sm text-cyan-400 hover:text-cyan-200 hover:underline" href={`#/${entry.related.kind}/${entry.related.slug}`}>{entry.related.label} →</a></li>}
                                </ul>
                            </section>
                        )}
                    </aside>
                </div>
                <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6">
                    <a href={`#${kind}`} className="inline-flex items-center gap-2 rounded text-sm font-medium text-cyan-400 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"><Arrow back /> Back to {parentLabel.toLowerCase()}</a>
                    <a href={kind === "projects" ? "#experience" : "#projects"} className="inline-flex items-center gap-2 rounded text-sm text-slate-300 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400">{kind === "projects" ? "Explore experience" : "Explore projects"} <Arrow /></a>
                </div>
            </article>
        </main>
    );
}
