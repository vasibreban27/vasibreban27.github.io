import type { PortfolioEntry } from "./projects";

export const experiences: PortfolioEntry[] = [
    {
        "slug": "nexttech-backend-developer",
        "title": "Junior Backend Developer",
        "company": "NextTech",
        "period": "November 2026 – Present",
        "status": "Current",
        "category": "Professional experience",
        "summary": "Business APIs, Angular features, and agentic software development.",
        "overview": "At NextTech, I develop business application features primarily in Java and Spring Boot, while contributing to Angular and TypeScript interfaces. My work spans backend design, frontend integration, reliability, and AI-assisted engineering within a collaborative development environment.",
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
        ],
        "detailSections": [
            {
                "id": "backend-engineering",
                "title": "Backend engineering & business workflows",
                "bullets": [
                    "Translate business requirements into REST API operations, domain and service-layer logic, request validation, and predictable error responses.",
                    "Use Spring Data JPA and PostgreSQL for relational data modeling and persistence, with Flyway migrations to evolve the schema alongside application features.",
                    "Apply experience from workflow-oriented projects such as Ticket Tracker and Timesheets Service to design features around business rules, state transitions, and data consistency."
                ]
            },
            {
                "id": "angular-integration",
                "title": "Angular frontend & API integration",
                "bullets": [
                    "Contribute to Angular and TypeScript application features alongside backend development, integrating UI interactions with REST API contracts.",
                    "Work across application boundaries to align user input, validation, and backend responses, helping ensure that business workflows remain consistent from the interface to the database."
                ]
            },
            {
                "id": "agentic-workflows",
                "title": "Agentic AI & development automation",
                "bullets": [
                    "Use Claude Code and coding agents to assist with feature implementation, repository exploration, debugging, test writing, and code review.",
                    "Coordinate agents through task decomposition and reusable skills that provide engineering context and project-specific conventions.",
                    "Review generated changes, validate assumptions against the existing codebase, and retain responsibility for technical decisions, testing, and maintainability."
                ]
            },
            {
                "id": "engineering-delivery",
                "title": "Testing, code review & feature delivery",
                "bullets": [
                    "Write and maintain automated tests for service-layer rules and API behavior, including boundary cases and regression scenarios.",
                    "Work with Git feature branches, pull requests, code reviews, and Docker-based development environments as part of iterative team delivery.",
                    "Contribute across backend functionality, frontend integration, persistence changes, and test coverage rather than focusing exclusively on a single technology."
                ]
            }
        ]
    },
    {
        "slug": "nexttech-java-intern",
        "title": "Java Development Intern",
        "company": "NextTech",
        "period": "September 2026 – October 2026",
        "category": "Internship",
        "summary": "Two Spring Boot projects: Ticket Tracker and Timesheets Service.",
        "overview": "I completed a Java development internship at NextTech through two practical backend projects. Ticket Tracker introduced structured REST API design and relational persistence; Timesheets Service added more complex employee time-off workflows, approval rules, and balance management.",
        "metrics": [
            {
                "value": "2",
                "label": "Backend projects"
            }
        ],
        "tags": [
            "Java",
            "Spring Boot",
            "PostgreSQL",
            "Spring Data JPA",
            "Flyway",
            "Spring Security",
            "OpenAPI",
            "REST APIs",
            "JUnit",
            "Git"
        ],
        "detailSections": [
            {
                "id": "ticket-tracker",
                "title": "Ticket Tracker — issue management & API design",
                "bullets": [
                    "Worked on a ticket-tracking backend with a relational domain model for users, projects, tickets, and comments.",
                    "Created database migration work incrementally with Flyway and verified the persistence chain through application-level tests.",
                    "Helped structure API specifications with separate OpenAPI endpoint contracts and reusable data schemas, keeping request and response models aligned with the backend."
                ]
            },
            {
                "id": "timesheets-workflows",
                "title": "Timesheets Service — time-off & approval workflows",
                "bullets": [
                    "Worked on time-off approval configuration, including designated approvers and administrator notification preferences.",
                    "Implemented and refined request submission logic with date-range and overlap validation, request states, and working-day or partial-day leave calculations.",
                    "Contributed to balance management features such as annual balance renewal and manual adjustments, as well as approved absence events for employee calendar views."
                ]
            },
            {
                "id": "data-integrity",
                "title": "Persistence, security & automated testing",
                "bullets": [
                    "Applied Spring Boot, Spring Data JPA, PostgreSQL, and Flyway across relational domain models and service-layer business logic.",
                    "Used request validation and authorization-aware API design to enforce business constraints.",
                    "Wrote automated tests for persistence behavior, time-off business rules, and boundary cases, and iterated on changes through Git branches and code review."
                ]
            },
            {
                "id": "internship-outcomes",
                "title": "Project outcomes",
                "bullets": [
                    "Delivered feature work across two backend projects, progressing from foundational domain modeling and REST contracts to more involved employee workflow rules.",
                    "Developed practical experience with relational consistency, automated testing, API design, and collaborative delivery."
                ]
            }
        ]
    },
    {
        "slug": "holisun-intern",
        "title": "Software Development Intern",
        "company": "Holisun",
        "period": "July 2026 – August 2026",
        "category": "Internship",
        "summary": "BFMS — fiscal validation, multi-company authorization, payments, and reporting.",
        "overview": "As part of an eight-person software development team at Holisun, I contributed to BFMS (Billing & Financial Management System), a Laravel-based application for managing company profiles, invoices, payments, and financial reports. My individual contributions focused on data correctness, company isolation, reporting, and finance-related workflows.",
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
            "Tailwind CSS",
            "Vite",
            "Laravel Queues",
            "PDF & Excel",
            "Automated Testing",
            "Jira",
            "Kanban"
        ],
        "related": {
            "kind": "projects",
            "slug": "bfms",
            "label": "BFMS project"
        },
        "detailSections": [
            {
                "id": "fiscal-data",
                "title": "Fiscal validation & company management",
                "bullets": [
                    "Implemented Romanian CUI checksum and IBAN MOD-97 validation, together with automated tests and clear validation feedback.",
                    "Built the issuer-company creation workflow and company-scoped bank-account CRUD, including duplicate checks, normalized data, authorization, and transactional writes.",
                    "Introduced centralized active-company validation to verify company membership before switching contexts or accessing financial records."
                ]
            },
            {
                "id": "financial-reporting",
                "title": "Financial reporting & PDF/Excel exports",
                "bullets": [
                    "Built client-statement and month-close reports with invoice, payment, outstanding balance, and VAT totals, including foreign-currency conversion based on the stored document exchange rate.",
                    "Implemented PDF and Excel exports and integrated reporting access for accountant, administrator, and operator roles.",
                    "Added downloadable invoice PDFs with fiscal and banking details, protected by company-level authorization; preserved fiscal identifiers as text in Excel and historical VAT data on issued invoices."
                ]
            },
            {
                "id": "payment-integrity",
                "title": "Payment reconciliation & email automation",
                "bullets": [
                    "Refined payment entry to display only eligible invoices, derive payment status from actual payments, and reject payments beyond the outstanding balance.",
                    "Used database locking during payment checks to protect concurrent updates, and enforced restrictions for settled, cancelled, or credit-note documents.",
                    "Moved invoice and payment notifications to queued delivery after database commits, preventing duplicate mail and avoiding interruptions when a client has no email address."
                ]
            },
            {
                "id": "team-delivery",
                "title": "Application usability, testing & team delivery",
                "bullets": [
                    "Refactored responsive Blade components, improved navigation on smaller screens, and prepared realistic repeatable seed data for the main user roles.",
                    "Collaborated in an eight-person team through Jira and Kanban, with automated tests for validation and access rules and a final project demonstration.",
                    "Delivered the documented individual contributions to BFMS, which improved the correctness of financial workflows and the usability of reporting and payment operations."
                ]
            }
        ],
        "links": [
            {
                "label": "BFMS repository and individual contributions",
                "href": "https://github.com/vasibreban27/BFMS"
            }
        ]
    },
    {
        "slug": "betfair-bootcamp",
        "title": "Full-Stack Development Bootcamp",
        "company": "Betfair Romania Development",
        "period": "March 2026 – May 2026",
        "category": "Bootcamp",
        "summary": "React board game catalog, authentication, Todo and weather apps.",
        "overview": "During the Betfair Romania Development Full-Stack Bootcamp, I progressed from HTML, CSS, and JavaScript fundamentals to a multi-feature React and TypeScript application, REST API exercises, relational databases, and containerized local development. My public bootcamp repository contains the practical frontend implementation and its mock API.",
        "tags": [
            "React",
            "TypeScript",
            "Vite",
            "React Router",
            "Jotai",
            "Zod",
            "React Toastify",
            "json-server-auth",
            "Node.js",
            "Express",
            "PostgreSQL",
            "Docker",
            "Podman",
            "pnpm"
        ],
        "detailSections": [
            {
                "id": "boardgame-catalog",
                "title": "Board game catalog — routed React application",
                "bullets": [
                    "Implemented a board game listing using reusable cards and API-driven data, with nested React Router routes for the catalog, individual game details, and adding a game.",
                    "Built game-detail views with image display and previous/next navigation, and a validated form for submitting board game names and image URLs.",
                    "Connected the catalog to a mock REST API. Signed-in users can access the add-game action, with bearer-token requests and success/error navigation."
                ]
            },
            {
                "id": "authentication",
                "title": "Authentication, state management & forms",
                "bullets": [
                    "Developed registration and login forms with Zod validation, field-level errors, and React Toastify feedback, including password confirmation.",
                    "Managed authentication state with Jotai and persistent browser storage, implementing login and logout behavior.",
                    "Used json-server-auth and a local JSON dataset to simulate authentication and authenticated API requests during frontend development."
                ]
            },
            {
                "id": "react-exercises",
                "title": "Todo, weather & interactive React exercises",
                "bullets": [
                    "Built a Todo module that reads, creates, updates, and deletes entries through REST requests, using reusable components and React state.",
                    "Integrated OpenWeatherMap into a weather module using browser geolocation, city/country search, asynchronous API calls, and temperature and weather-icon display.",
                    "Practiced component props, hooks, reusable styling, forms, and event handling through a configurable counter and the other interactive features."
                ]
            },
            {
                "id": "backend-foundations",
                "title": "Backend, database & containerization foundations",
                "bullets": [
                    "Studied and practiced Node.js and Express backend structure, HTTP methods, routing, middleware, status codes, and REST API conventions.",
                    "Worked with PostgreSQL tables, primary/foreign keys, SQL CRUD, and local database containers using Docker and Podman.",
                    "Configured Vite to proxy frontend requests to json-server-auth and used pnpm scripts to run the frontend and mock server together. A real Express/PostgreSQL backend remains a potential extension of this repository, not an already completed integration."
                ]
            }
        ],
        "links": [
            {
                "label": "Full-Stack Bootcamp — GitHub repository",
                "href": "https://github.com/vasibreban27/fullstack-bootcamp"
            }
        ]
    }
];
