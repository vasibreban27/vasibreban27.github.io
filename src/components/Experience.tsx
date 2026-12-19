import { experiences } from "../data/experiences";
import PortfolioList from "./PortfolioList";

export default function Experience() {
    return <PortfolioList entries={experiences} kind="experience" />;
}
