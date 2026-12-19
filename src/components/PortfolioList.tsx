import type { PortfolioEntry, PortfolioKind } from "../data/projects";

type Props = {
    entries: PortfolioEntry[];
    kind: PortfolioKind;
};

function PortfolioCard({ entry, kind }: { entry: PortfolioEntry; kind: PortfolioKind }) {
    const tags = entry.tags.slice(0, 3);

    return (
        <a
            href={`#/${kind}/${entry.slug}`}
            onClick={event => {
                // Preserve the originating section in browser history for ordinary navigation.
                if (event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
                    window.history.replaceState(window.history.state, "", `#${kind}`);
                }
            }}
            className="group flex min-w-0 flex-col rounded-xl border border-slate-800 bg-slate-900/35 p-5 transition-colors hover:border-cyan-400/50 hover:bg-slate-900/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 sm:p-6"
        >
            <div className="mb-3 flex items-start justify-between gap-3">
                <span className="text-xs font-mono text-cyan-400">{entry.company ?? entry.category}</span>
                {entry.status && (
                    <span className={`shrink-0 rounded px-2 py-1 text-[10px] font-medium ${entry.status === "Current" || entry.status === "Completed" ? "bg-cyan-400/10 text-cyan-300" : "bg-slate-800 text-slate-300"}`}>
                        {entry.status}
                    </span>
                )}
            </div>
            <h3 className="text-lg font-semibold leading-snug text-white group-hover:text-cyan-300 sm:text-xl">{entry.title}</h3>
            {entry.period && <p className="mt-1 text-xs text-slate-400">{entry.period}</p>}
            <p className="mb-5 mt-3 text-sm leading-relaxed text-slate-400">{entry.summary}</p>
            <div className="mt-auto flex flex-wrap gap-1.5">
                {tags.map(tag => <span key={tag} className="rounded border border-slate-700/80 px-2 py-1 text-[11px] text-slate-300">{tag}</span>)}
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-3 text-sm font-medium text-cyan-400">
                View details
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
            </div>
        </a>
    );
}

export default function PortfolioList({ entries, kind }: Props) {
    const isProject = kind === "projects";

    return (
        <section id={kind} className="mx-auto max-w-6xl px-6 py-18 sm:py-20" aria-labelledby={`${kind}-heading`}>
            <h2 id={`${kind}-heading`} className="mb-7 flex items-center gap-4 text-3xl font-bold text-white">
                <span className="font-mono text-xl text-cyan-400">{isProject ? "03." : "02."}</span>
                {isProject ? "Projects" : "Experience"}
                <span aria-hidden="true" className="ml-4 h-px flex-1 bg-gray-800" />
            </h2>
            <div className={`grid gap-4 sm:grid-cols-2 ${isProject ? "lg:grid-cols-3" : ""}`}>
                {entries.map(entry => <PortfolioCard key={entry.slug} entry={entry} kind={kind} />)}
            </div>
        </section>
    );
}
