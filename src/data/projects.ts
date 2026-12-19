export type Project = {
    title: string;
    description: string;
    tags: string[];
    github?: string;
};

export const projects: Project[] = [
    {
        title: "Bayesian Portfolio Optimization",
        description:
            "Bachelor's thesis in development exploring adaptive portfolio optimization through Bayesian market risk estimation. The research aims to compare asset allocation strategies under uncertainty through reproducible Python experiments.",
        tags: ["Python", "NumPy", "Pandas", "Matplotlib", "Bayesian Methods", "Portfolio Optimization"],
        github: "https://github.com/vasibreban27/bayesian-portofolio",
    },
    {
        title: "Volt Energy Management System",
        description:
            "Completed full-stack distributed energy management platform for smart meter administration, hourly consumption monitoring, and real-time overconsumption alerts. Built with Spring Boot microservices, RabbitMQ-based event-driven messaging, load-balanced monitoring replicas, WebSocket notifications, secure authentication, and a React dashboard. Containerized with Docker and Traefik, with CI/CD and a successful Microsoft Azure deployment.",
        tags: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "RabbitMQ", "React", "TypeScript", "Docker", "Traefik", "WebSockets", "Azure", "GitLab CI/CD"],
        github: "https://github.com/vasibreban27/volt-energy-management-system",
    },
    {
        title: "BFMS",
        description:
            "Billing and financial management platform developed by an eight-person team during my Holisun internship. Contributed to fiscal-data validation, company-scoped authorization, payments, PDF/Excel reporting, and application usability.",
        tags: ["PHP", "Laravel", "Blade", "MySQL", "Tailwind CSS", "Jira", "Kanban"],
        github: "https://github.com/vasibreban27/BFMS",
    },
    {
        title: "Semantic Parking Detector",
        description:
            "Collaborative computer vision project for classifying parking spaces as free or occupied. Combines pretrained YOLO vehicle detection with polygon-based occupancy heuristics, PKLot annotations, and evaluation metrics. Currently in development.",
        tags: ["Python", "OpenCV", "YOLO", "PyTorch", "NumPy", "pytest", "PKLot"],
        github: "https://github.com/andrei-mandroc/Semantic-Parking-Detector",
    },
    {
        title: "TACO Trash Instance Segmentation",
        description:
            "Computer vision project for detecting and segmenting individual waste objects in real-world images using the TACO dataset. Explores Mask R-CNN training and evaluation for automated waste recognition.",
        tags: ["Python", "PyTorch", "Mask R-CNN", "Computer Vision", "Deep Learning"],
        github: "https://github.com/vasibreban27/taco-trash-instance-segmentation",
    },
    {
        title: "ResQ",
        description:
            "Hackathon project exploring crisis response through location-based connections between people requesting assistance and nearby responders. Integrates map visualization and experimental AI-assisted triage to help prioritize requests.",
        tags: ["Vue.js", "Spring Boot", "PostgreSQL", "Leaflet", "Gemini AI"],
        github: "https://github.com/vasibreban27/PoliHack",
    },
    {
        title: "Instagram Clone",
        description:
            "Collaborative full-stack social media application with posts, likes, and user profiles. Integrates Cloudinary for image storage and Neon for a shared serverless PostgreSQL database.",
        tags: ["React", "Spring Boot", "PostgreSQL", "Neon", "Cloudinary"],
        github: "https://github.com/vasibreban27/Instagram-Clone",
    },
    {
        title: "Sign Detection Image Processing",
        description:
            "Computer vision project exploring image preprocessing, feature extraction, and detection algorithms to identify traffic sign regions in images.",
        tags: ["C/C++", "OpenCV", "Computer Vision", "Image Processing"],
        github: "https://github.com/vasibreban27/Sign-Detection-Image-Processing",
    },
    {
        title: "Global Life Expectancy ML",
        description:
            "Machine learning project analyzing global life expectancy through data preprocessing, feature engineering, and comparative regression modeling to investigate factors associated with life expectancy.",
        tags: ["Python", "Scikit-learn", "Pandas", "Machine Learning", "Data Analysis"],
        github: "https://github.com/vasibreban27/global-life-expectancy-ml",
    },
    {
        title: "CabanaAnuca",
        description:
            "Full-stack booking platform for a mountain resort, supporting online reservations, Stripe payments, automated email confirmations, and Google Maps integration.",
        tags: ["Spring Boot", "MySQL", "JavaScript", "Stripe", "Google Maps"],
        github: "https://github.com/vasibreban27/CabanaAnuca",
    },
    {
        title: "RV-AUTO-SELLER",
        description:
            "Vehicle marketplace featuring JWT-based authentication, role-based access, vehicle listings, user feedback, and meeting scheduling between buyers and sellers.",
        tags: ["Vue.js", "Spring Boot", "PostgreSQL", "JWT"],
        github: "https://github.com/vasibreban27/RV-AUTO-SELLER",
    },
    {
        title: "Smart Traffic Light",
        description:
            "FPGA-based traffic control system using hardware-implemented fuzzy logic to adapt green light durations to congestion inputs.",
        tags: ["VHDL", "Zybo Z20", "Vivado", "Fuzzy Logic"],
        github: "https://github.com/vasibreban27/Smart-Traffic-Light",
    },
];
