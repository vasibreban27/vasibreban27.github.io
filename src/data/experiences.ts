import type { PortfolioEntry } from "./projects";

export const experiences: PortfolioEntry[] = [
    {
        "slug": "nexttech-backend-developer",
        "title": "Junior Backend Developer",
        "company": "NextTech",
        "period": "November 2026 – Present",
        "status": "Current",
        "category": "Professional experience",
        "summary": "Java backend, Angular frontend, and AI-assisted engineering.",
        "overview": "My current role at NextTech focuses on implementing maintainable business software as part of a development team. I work mainly with Java and Spring Boot, and also contribute to Angular frontend features.",
        "contributions": [
            "Translate business requirements into REST endpoints, service-layer logic, validation, and relational persistence.",
            "Contribute to Angular and TypeScript interfaces integrated with the backend.",
            "Use Claude Code, reusable agent skills, and coordinated coding agents to support implementation, debugging, and review."
        ],
        "approach": [
            "Use Spring Data JPA, PostgreSQL and Flyway for persistence and migrations, with Docker-based development environments.",
            "Write automated tests for business rules and API behavior; work through feature branches, pull requests, code review and iterative delivery.",
            "Keep AI-assisted changes subject to the same engineering review, testing and maintainability standards."
        ],
        "outcomes": [
            "Ongoing contributions to backend business functionality, frontend integration, migrations, and automated tests.",
            "Internal implementation details and quantitative business results are not published."
        ],
        "tags": [
            "Java",
            "Spring Boot",
            "Angular",
            "TypeScript",
            "Spring Data JPA",
            "PostgreSQL",
            "Flyway",
            "Docker",
            "Claude Code",
            "AI Agents",
            "Agent Orchestration",
            "Git"
        ]
    },
    {
        "slug": "nexttech-java-intern",
        "title": "Java Development Intern",
        "company": "NextTech",
        "period": "September 2026 – October 2026",
        "category": "Internship",
        "summary": "Ticket Tracker and Timesheets Service built with Spring Boot.",
        "overview": "A hands-on Java internship focused on developing backend applications, relational data modeling, and engineering practices through two projects: Ticket Tracker and Timesheets Service.",
        "contributions": [
            "Developed backend functionality for both projects using Java and Spring Boot.",
            "Worked on REST APIs, persistence, validation, and business logic.",
            "Applied feedback through Git-based collaborative development."
        ],
        "approach": [
            "Structured application logic in layers, used relational databases, and practiced automated testing and API design.",
            "Iterated on features through technical feedback and version control workflows."
        ],
        "outcomes": [
            "Built practical experience across two backend projects in the internship.",
            "Strengthened Spring Boot, SQL, REST API design, testing, and collaboration skills."
        ],
        "metrics": [
            {
                "value": "2",
                "label": "Backend projects"
            }
        ],
        "tags": [
            "Java",
            "Spring Boot",
            "REST APIs",
            "SQL",
            "Automated Testing",
            "Git"
        ]
    },
    {
        "slug": "holisun-intern",
        "title": "Software Development Intern",
        "company": "Holisun",
        "period": "July 2026 – August 2026",
        "category": "Internship",
        "summary": "Financial management features and reporting in an eight-person team.",
        "overview": "During my internship at Holisun, I contributed to BFMS, a billing and financial management application developed by an eight-person team.",
        "contributions": [
            "Implemented fiscal data validation, bank-account management, multi-company authorization, payment improvements, and financial reporting.",
            "Built PDF and Excel export features and improved responsive Blade components, queued notifications, and test/seed data.",
            "Collaborated with teammates using Jira and Kanban."
        ],
        "approach": [
            "Used Laravel MVC, MySQL and Blade, with database transactions, authorization checks and automated tests for business-critical logic.",
            "Designed features around financial data correctness, company isolation, and usability."
        ],
        "outcomes": [
            "Delivered the contributions listed in the BFMS repository's individual contribution section, with a final collaborative presentation.",
            "Gained experience developing financial-domain functionality within a team."
        ],
        "metrics": [
            {
                "value": "8",
                "label": "Team members"
            }
        ],
        "tags": [
            "PHP",
            "Laravel",
            "Blade",
            "MySQL",
            "Jira",
            "Kanban"
        ],
        "related": {
            "kind": "projects",
            "slug": "bfms",
            "label": "BFMS project"
        }
    },
    {
        "slug": "betfair-bootcamp",
        "title": "Full-Stack Development Bootcamp",
        "company": "Betfair Romania Development",
        "period": "March 2026 – May 2026",
        "category": "Bootcamp",
        "summary": "React, Node.js, APIs, and containerized PostgreSQL.",
        "overview": "Selected participant in a competitive full-stack bootcamp focused on building modern web applications and understanding frontend/backend integration.",
        "contributions": [
            "Built interactive interfaces using React, TypeScript, JavaScript, HTML and CSS.",
            "Implemented Node.js and Express backend functionality, including REST routing and request handling.",
            "Worked with PostgreSQL in Docker and Podman development environments."
        ],
        "approach": [
            "Practiced reusable frontend components, responsive design, validation, API communication and relational data.",
            "Used Git and structured project organization throughout iterative development."
        ],
        "outcomes": [
            "Developed hands-on full-stack skills across frontend, backend, and containerized databases.",
            "Built a stronger foundation for later collaborative and industry projects."
        ],
        "tags": [
            "React",
            "Node.js",
            "Express",
            "TypeScript",
            "Docker & Podman",
            "PostgreSQL"
        ]
    }
];
