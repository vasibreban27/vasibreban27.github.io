export type PortfolioKind = "projects" | "experience";

export type PortfolioDetailSection = {
    id: string;
    title: string;
    bullets: string[];
};

export type PortfolioEntry = {
    slug: string;
    title: string;
    category: string;
    status?: string;
    summary: string;
    overview: string;
    tags: string[];
    company?: string;
    period?: string;
    github?: string;
    metrics?: { value: string; label: string }[];
    links?: { label: string; href: string }[];
    related?: { kind: PortfolioKind; slug: string; label: string };
} & (
    | { detailSections: PortfolioDetailSection[]; contributions?: never; approach?: never; outcomes?: never }
    | { detailSections?: never; contributions: string[]; approach: string[]; outcomes: string[] }
);

export const projects: PortfolioEntry[] = [
    {
        "slug": "volt-energy-management-system",
        "title": "Volt Energy Management System",
        "category": "Distributed systems",
        "status": "Completed",
        "summary": "Event-driven energy monitoring with microservices and real-time alerts.",
        "overview": "A full-stack platform for smart meter administration, hourly energy consumption, and overconsumption notifications. The system supports separate client and administrator workflows, including live support.",
        "contributions": [
            "Implemented the distributed platform around independent authentication, user, device, monitoring, messaging, and support components.",
            "Built separate administrator and client workflows in React, including meter assignments, consumption charts, notifications, and support conversations.",
            "Containerized the stack and configured automated delivery to Microsoft Azure."
        ],
        "approach": [
            "Traefik routes HTTP and WebSocket traffic. Database-backed services own their PostgreSQL stores; monitoring replicas share the monitoring database.",
            "RabbitMQ carries user and device synchronization events via transactional outboxes and routes simulated readings into device-partitioned monitoring queues.",
            "Monitoring aggregates readings by UTC hour, deduplicates readings, persists alerts, and publishes them for WebSocket delivery. Docker Compose and GitLab CI/CD support deployment."
        ],
        "outcomes": [
            "Successfully deployed to an Azure Ubuntu VM; cloud resources were later removed to preserve student credits.",
            "The local deployment includes 21 containers, three monitoring replicas, and three simulator instances.",
            "The repository includes service test suites, frontend checks, Docker smoke tests, deployment documentation, and a GitHub Actions CI workflow."
        ],
        "metrics": [
            {
                "value": "21",
                "label": "Local containers"
            },
            {
                "value": "3",
                "label": "Monitoring replicas"
            },
            {
                "value": "Azure",
                "label": "Deployment verified"
            }
        ],
        "tags": [
            "Java",
            "Spring Boot",
            "Spring Security",
            "PostgreSQL",
            "RabbitMQ",
            "React",
            "TypeScript",
            "Docker",
            "Traefik",
            "WebSockets",
            "Azure",
            "GitLab CI/CD"
        ],
        "github": "https://github.com/vasibreban27/volt-energy-management-system",
        "links": [
            {
                "label": "Architecture & deployment guide",
                "href": "https://github.com/vasibreban27/volt-energy-management-system#architecture"
            },
            {
                "label": "CI workflow",
                "href": "https://github.com/vasibreban27/volt-energy-management-system/actions/workflows/ci.yml"
            }
        ]
    },
    {
        "slug": "bayesian-portfolio-optimization",
        "title": "Bayesian Portfolio Optimization",
        "category": "Bachelor's thesis",
        "status": "In development",
        "summary": "Adaptive asset allocation through Bayesian market risk estimation.",
        "overview": "My bachelor's thesis explores the use of Bayesian approaches to estimate market risk and compare adaptive portfolio allocation strategies under uncertainty. This is a research project in progress, rather than a finished investment product.",
        "contributions": [
            "Established the Python project structure and package metadata for bayesian-portofolio (version 0.1.0).",
            "Defined the research focus around uncertainty estimation, financial modeling, and reproducible optimization experiments."
        ],
        "approach": [
            "Use Python, NumPy, Pandas, and Matplotlib for data processing, numerical experiments, and visualization.",
            "Planned work: implement Bayesian risk estimation, integrate it into portfolio optimization, and compare strategies on a reproducible evaluation setup."
        ],
        "outcomes": [
            "The repository provides the initial package configuration and research direction.",
            "Comparative performance and final thesis results are not yet available."
        ],
        "tags": [
            "Python",
            "NumPy",
            "Pandas",
            "Matplotlib",
            "Bayesian Methods",
            "Portfolio Optimization"
        ],
        "github": "https://github.com/vasibreban27/bayesian-portofolio"
    },
    {
        "slug": "bfms",
        "title": "BFMS",
        "category": "Industry project",
        "summary": "Billing, payments, company-scoped access, and financial reporting.",
        "overview": "Billing and Financial Management System, developed by an eight-person team during my software development internship at Holisun. The platform handles financial documents, issuers, clients, payments, and reporting.",
        "contributions": [
            "Implemented Romanian CUI and IBAN validation, issuer and bank-account management, and company-scoped authorization.",
            "Developed client statements, month-close reports, PDF invoice downloads, and Excel exports; handled exchange-rate conversion and VAT snapshots.",
            "Improved payment eligibility and remaining-balance validation, queued email notifications, responsive Blade components, and shared seed data."
        ],
        "approach": [
            "Used Laravel controllers, services, Eloquent models, and relational migrations within an MVC application.",
            "Centralized active-company checks, used database transactions and locks where consistency mattered, and queued notifications after commits.",
            "Validated business rules with automated tests and collaborated using Jira and Kanban."
        ],
        "outcomes": [
            "Delivered reporting, validation, authorization, payment, and usability features documented in the repository's individual contribution section.",
            "Helped prepare a collaborative internship project demonstration. The overall platform still lists some modules as in progress or planned."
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
            "Tailwind CSS",
            "Jira",
            "Kanban"
        ],
        "github": "https://github.com/vasibreban27/BFMS",
        "related": {
            "kind": "experience",
            "slug": "holisun-intern",
            "label": "Holisun internship"
        }
    },
    {
        "slug": "semantic-parking-detector",
        "title": "Semantic Parking Detector",
        "category": "Computer vision",
        "status": "In development",
        "summary": "YOLO and geometric rules for parking-space occupancy detection.",
        "overview": "A collaborative computer vision project detecting free and occupied spaces from parking lot images. The project combines vehicle detections with parking-space polygons and evaluates occupancy on the PKLot dataset.",
        "contributions": [
            "Worked as part of a two-person team on a shared detection, annotation, geometry, visualization, testing, and evaluation pipeline.",
            "The team integrated pretrained YOLO, PKLot XML annotations, rule-based occupancy classification, and a desktop test bench."
        ],
        "approach": [
            "Run vehicle detection, map bounding boxes to parking polygons using geometric rules, and render occupied/free predictions.",
            "Calibrate detector settings and occupancy rules on validation images, then lock the configuration for a separate test split across three cameras and multiple weather conditions.",
            "Use pytest for deterministic logic and integration tests; keep the real-model evaluation separate."
        ],
        "outcomes": [
            "Documented occupied-class micro F1 of 94.15% on 216 validation images and 93.01% on 72 held-out test images (4,028 evaluated spaces).",
            "The README records 235 passing tests in the latest documented full local run. The test-day selection was revised after an annotation-quality review, so results should be interpreted within the documented setup."
        ],
        "metrics": [
            {
                "value": "93.01%",
                "label": "Held-out occupied F1"
            },
            {
                "value": "4,028",
                "label": "Evaluated test spaces"
            },
            {
                "value": "235",
                "label": "Documented passing tests"
            }
        ],
        "tags": [
            "Python",
            "OpenCV",
            "YOLO",
            "PyTorch",
            "NumPy",
            "pytest",
            "PKLot"
        ],
        "github": "https://github.com/andrei-mandroc/Semantic-Parking-Detector",
        "links": [
            {
                "label": "Evaluation methodology",
                "href": "https://github.com/andrei-mandroc/Semantic-Parking-Detector/blob/main/docs/evaluation.md"
            }
        ]
    },
    {
        "slug": "taco-trash-instance-segmentation",
        "title": "TACO Trash Instance Segmentation",
        "category": "Deep learning",
        "summary": "Mask R-CNN instance segmentation and multi-task learning.",
        "overview": "An academic deep learning project for detecting individual waste objects in real-world images. The pipeline uses a COCO-format TACO dataset to predict object classes, bounding boxes, and masks.",
        "contributions": [
            "Prepared and analyzed the dataset, filtered to ten foreground classes, and implemented a reproducible training and evaluation workflow.",
            "Compared an adapted pretrained baseline, fine-tuned Mask R-CNN, and a multi-task model with an auxiliary image-level classification head."
        ],
        "approach": [
            "Used Mask R-CNN with a ResNet-50/FPN backbone, transfer learning, 512-pixel images, and AdamW; trained and evaluated in Google Colab.",
            "Evaluated precision, recall, F1, mask IoU, and COCO-style metrics; compared ground truth with visual predictions."
        ],
        "outcomes": [
            "The auxiliary-head variant improved test F1 at IoU 0.50 from 0.1915 to 0.2272 and recall from 0.1236 to 0.1676 versus the fine-tuned model.",
            "The fine-tuned model achieved mean matched mask IoU of 0.8296. Adding the auxiliary head traded precision for recall; small objects and class imbalance remain limitations."
        ],
        "metrics": [
            {
                "value": "10",
                "label": "Foreground classes"
            },
            {
                "value": "1,123",
                "label": "Clean images"
            },
            {
                "value": "0.2272",
                "label": "Auxiliary model test F1"
            }
        ],
        "tags": [
            "Python",
            "PyTorch",
            "Mask R-CNN",
            "Computer Vision",
            "Deep Learning"
        ],
        "github": "https://github.com/vasibreban27/taco-trash-instance-segmentation",
        "links": [
            {
                "label": "Model evaluation & results",
                "href": "https://github.com/vasibreban27/taco-trash-instance-segmentation#results"
            }
        ]
    },
    {
        "slug": "resq",
        "title": "ResQ",
        "category": "Hackathon",
        "summary": "Location-based community support and experimental AI triage.",
        "overview": "A collaborative PoliHack prototype exploring how requests for help can be matched with nearby community responders. It is not a replacement for official emergency services.",
        "contributions": [
            "Contributed to a team building a crisis-response application with role-based workflows and location-aware request discovery.",
            "The project combines a map interface with a backend for requests, user roles, and experimental triage."
        ],
        "approach": [
            "Built around a Vue PWA frontend, Leaflet maps and a Java/Spring backend with PostgreSQL.",
            "The prototype uses GPS or manually selected locations, proximity filtering, and an experimental Gemini-based priority signal."
        ],
        "outcomes": [
            "Produced a hackathon prototype with separate request and responder journeys. The triage concept was experimental, not clinically validated."
        ],
        "tags": [
            "Vue.js",
            "Spring Boot",
            "PostgreSQL",
            "Leaflet",
            "Gemini AI"
        ],
        "github": "https://github.com/vasibreban27/PoliHack"
    },
    {
        "slug": "instagram-clone",
        "title": "Instagram Clone",
        "category": "Full-stack development",
        "summary": "Social platform with posts, voting, media, and moderation.",
        "overview": "A collaborative full-stack social application supporting posts, tags, comments, voting, user profiles, and an administration and moderation module.",
        "contributions": [
            "Collaborated on the development of a social platform with API-driven user flows and database-backed content.",
            "The team integrated shared media storage, a relational database, authentication, and frontend testing."
        ],
        "approach": [
            "React and Vite provide the frontend; separate Spring Boot applications handle the main backend and admin/moderation module.",
            "Neon hosts PostgreSQL; Cloudinary stores uploaded media. JWT-based authentication protects access.",
            "Frontend verification is supported through Vitest, React Testing Library, and Cypress."
        ],
        "outcomes": [
            "The repository documents a working application structure, key content and moderation workflows, and local setup and test procedures.",
            "The test suite supports unit, component, and end-to-end verification."
        ],
        "tags": [
            "React",
            "Spring Boot",
            "PostgreSQL",
            "Neon",
            "Cloudinary"
        ],
        "github": "https://github.com/vasibreban27/Instagram-Clone"
    },
    {
        "slug": "sign-detection",
        "title": "Sign Detection Image Processing",
        "category": "Computer vision",
        "summary": "Classical OpenCV detection and rule-based traffic sign recognition.",
        "overview": "A collaborative C++ and OpenCV application for recognizing a limited set of traffic signs in still images without machine learning.",
        "contributions": [
            "Co-developed an interpretable image-processing pipeline for candidate detection and sign recognition.",
            "The project includes documented recognition rules for eight sign types, including STOP, Yield, and No Entry."
        ],
        "approach": [
            "Convert preprocessed images to HSV, segment sign colors, clean the masks using morphology, and extract contours.",
            "Filter candidates using geometry, analyze their shape and internal visual properties, then apply sign-specific validation rules."
        ],
        "outcomes": [
            "The README documents successful visual recognition examples and known limitations.",
            "Fixed color thresholds make the system sensitive to lighting and occlusion; it is not a general-purpose or quantitatively benchmarked recognizer."
        ],
        "metrics": [
            {
                "value": "8",
                "label": "Supported sign classes"
            }
        ],
        "tags": [
            "C/C++",
            "OpenCV",
            "Computer Vision",
            "Image Processing"
        ],
        "github": "https://github.com/vasibreban27/Sign-Detection-Image-Processing"
    },
    {
        "slug": "global-life-expectancy-ml",
        "title": "Global Life Expectancy ML",
        "category": "Machine learning",
        "summary": "Exploratory analysis and comparative regression modeling.",
        "overview": "An Intelligent Systems coursework project using the Global Country Information Dataset 2023 to explore country-level indicators and predict life expectancy.",
        "contributions": [
            "Created exploratory analysis and modeling notebooks covering missing values, distributions, correlations, feature cleaning, and prediction.",
            "Compared regression approaches on a consistent train/test split."
        ],
        "approach": [
            "Clean and encode tabular data, scale features where appropriate, and compare linear regression, trees, random forests, and neighbor-based models.",
            "Evaluate with MAE, MSE, RMSE, and R² to compare predictive performance."
        ],
        "outcomes": [
            "Delivered the D1 exploratory analysis and D2 supervised learning workflow as reproducible notebooks.",
            "A final numerical test score is not yet documented in the README."
        ],
        "tags": [
            "Python",
            "Scikit-learn",
            "Pandas",
            "Machine Learning",
            "Data Analysis"
        ],
        "github": "https://github.com/vasibreban27/global-life-expectancy-ml"
    },
    {
        "slug": "cabana-anuca",
        "title": "CabanaAnuca",
        "category": "Full-stack development",
        "summary": "Resort booking, Stripe checkout, and reservation confirmations.",
        "overview": "A full-stack website for showcasing a cabin resort and supporting a reservation and payment journey.",
        "contributions": [
            "Developed the cabin showcase and reservation flow, payment integration, and confirmation notifications.",
            "Integrated contact and location information so visitors could explore the resort."
        ],
        "approach": [
            "Used HTML, CSS, and JavaScript for the interface, Spring Boot for the backend, and MySQL for persistence.",
            "Integrated Stripe Checkout and email notifications for the reservation/payment workflow, with Google Maps for location information."
        ],
        "outcomes": [
            "The repository documents an end-to-end booking and payment workflow and local setup instructions.",
            "Automated test expansion, mobile responsiveness, and additional security hardening are listed as future improvements."
        ],
        "tags": [
            "Spring Boot",
            "MySQL",
            "JavaScript",
            "Stripe",
            "Google Maps"
        ],
        "github": "https://github.com/vasibreban27/CabanaAnuca"
    },
    {
        "slug": "rv-auto-seller",
        "title": "RV-AUTO-SELLER",
        "category": "Full-stack development",
        "summary": "Vehicle marketplace with listings, reviews, and test-drive scheduling.",
        "overview": "A vehicle marketplace that connects prospective buyers and sellers through listings, search filters, scheduling, and feedback.",
        "contributions": [
            "Developed a full-stack marketplace project around account access, listing management, appointment requests, and user feedback.",
            "The application supports browsing, image upload, personal dashboards, and seller reviews."
        ],
        "approach": [
            "Vue 3, Vue Router and Axios connect the frontend to a Spring Boot API.",
            "Spring Security and JWT handle authentication; JPA/Hibernate and PostgreSQL model the marketplace data."
        ],
        "outcomes": [
            "Delivered the documented application workflows for creating listings, finding vehicles, scheduling appointments, and managing reviews."
        ],
        "tags": [
            "Vue.js",
            "Spring Boot",
            "PostgreSQL",
            "JWT"
        ],
        "github": "https://github.com/vasibreban27/RV-AUTO-SELLER"
    },
    {
        "slug": "smart-traffic-light",
        "title": "Smart Traffic Light",
        "category": "Embedded systems",
        "summary": "Adaptive FPGA traffic control using fuzzy logic.",
        "overview": "A hardware-software co-design project for adapting traffic-light green durations to simulated congestion on a Zynq-7000 FPGA development board.",
        "contributions": [
            "Implemented a project combining a software signal-processing component with hardware fuzzy inference and a traffic-light finite state machine.",
            "Provided a serial terminal interface for observing decisions and switching between demonstration modes."
        ],
        "approach": [
            "The ARM processing system reads analog inputs, smooths them, and transfers processed values to programmable logic over AXI.",
            "A custom VHDL fuzzy accelerator maps traffic density to green time; a hardware state machine drives the onboard LEDs."
        ],
        "outcomes": [
            "Demonstrated adjustable green durations on the Zybo platform, with the documented fuzzy output range of 5–30 seconds.",
            "The repository includes hardware setup, synthesis and execution instructions, and example terminal output. This is an academic prototype, not a deployed road-control system."
        ],
        "metrics": [
            {
                "value": "5–30 s",
                "label": "Configured green-time range"
            }
        ],
        "tags": [
            "VHDL",
            "Zybo Z20",
            "Vivado",
            "Fuzzy Logic"
        ],
        "github": "https://github.com/vasibreban27/Smart-Traffic-Light"
    }
];
