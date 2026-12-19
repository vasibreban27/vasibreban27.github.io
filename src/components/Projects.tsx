import { projects } from "../data/projects";
import PortfolioList from "./PortfolioList";

export default function Projects() {
    return <PortfolioList entries={projects} kind="projects" />;
}
