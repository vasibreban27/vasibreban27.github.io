import { useEffect, useSyncExternalStore } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import PortfolioDetail from "./components/PortfolioDetail";
import { projects } from "./data/projects";
import type { PortfolioKind } from "./data/projects";
import { experiences } from "./data/experiences";

function subscribeToHash(callback: () => void) {
    window.addEventListener("hashchange", callback);
    return () => window.removeEventListener("hashchange", callback);
}

const getHash = () => window.location.hash;

function App() {
    const hash = useSyncExternalStore(subscribeToHash, getHash);
    const match = /^#\/(projects|experience)\/([a-z0-9-]+)\/?$/.exec(hash);
    const kind = match?.[1] as PortfolioKind | undefined;
    const entry = kind ? (kind === "projects" ? projects : experiences).find(item => item.slug === match?.[2]) : undefined;
    const detailRoute = hash.startsWith("#/");

    useEffect(() => {
        document.title = entry ? `${entry.title} | Vasile Breban` : "Vasile Breban | Software Engineer";
        const frame = window.requestAnimationFrame(() => {
            if (detailRoute) {
                window.scrollTo(0, 0);
                document.getElementById("portfolio-detail-title")?.focus({ preventScroll: true });
            } else if (["#about", "#experience", "#projects", "#skills", "#contact"].includes(hash)) {
                document.getElementById(hash.slice(1))?.scrollIntoView();
            } else if (!hash || hash === "#home") {
                window.scrollTo(0, 0);
            }
        });
        return () => window.cancelAnimationFrame(frame);
    }, [hash, entry, detailRoute]);

    return (
        <div className="bg-gray-950 text-white min-h-screen">
            <Navbar />
            {detailRoute ? (
                entry && kind ? (
                    <PortfolioDetail key={`${kind}/${entry.slug}`} entry={entry} kind={kind} />
                ) : (
                    <main className="mx-auto flex min-h-[75vh] max-w-5xl flex-col items-start justify-center gap-5 px-6 pt-24">
                        <h1 id="portfolio-detail-title" tabIndex={-1} className="text-4xl font-bold outline-none">Page not found</h1>
                        <a href="#projects" className="text-cyan-400 hover:underline">Back to portfolio projects</a>
                    </main>
                )
            ) : (
                <main>
                    <Hero />
                    <About />
                    <Experience />
                    <Projects />
                    <Skills />
                    <Contact />
                </main>
            )}
            <Footer />
        </div>
    );
}

export default App;
