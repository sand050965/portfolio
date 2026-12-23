export const navItems = [
    { name: "About", link: "#about" },
    { name: "Work Experience", link: "#work-experience" },
    { name: "Projects", link: "#projects" },
    { name: "Tech Stacks", link: "#tech-stacks" },
    { name: "Contact", link: "#contact" },
];

export const gridItems = [
    {
        id: 1,
        title: "3+ years of work experience in software engineering",
        description: "",
        className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
        imgClassName: "w-full h-full",
        titleClassName: "justify-end",
        img: "/common/project.svg",
        spareImg: "",
    },
    {
        id: 2,
        title: "Based in Seattle, WA 🇺🇸",
        description: "",
        className: "lg:col-span-2 md:col-span-3 md:row-span-2",
        imgClassName: "",
        titleClassName: "justify-start",
        img: "",
        spareImg: "",
    },
    {
        id: 3,
        title: "Soft Skills",
        className: "lg:col-span-2 md:col-span-3 md:row-span-2",
        imgClassName: "",
        titleClassName: "justify-center",
        img: "",
        spareImg: "",
    },
    {
        id: 4,
        title: "M.S. Computer Science",
        description: "Northeastern University",
        className: "lg:col-span-2 md:col-span-3 md:row-span-1",
        imgClassName: "",
        titleClassName: "justify-start",
        img: "/common/grid.svg",
        spareImg: "/common/doc.svg",
        link: "https://www.linkedin.com/in/blake-yang-0a91aa228/"
    },

    {
        id: 5,
        title: "30+ end-to-end production-ready projects.",
        description: "What I've built",
        className: "md:col-span-3 md:row-span-2",
        imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
        titleClassName: "justify-center md:justify-start lg:justify-center",
        img: "/common/code.svg",
        spareImg: "/common/grid.svg",
    },
    {
        id: 6,
        title: "Interested in working together?",
        description: "",
        className: "lg:col-span-2 md:col-span-3 md:row-span-1",
        imgClassName: "",
        titleClassName: "justify-center md:max-w-full max-w-60 text-center",
        img: "",
        spareImg: "",
    },
];

export const workExperience = [
    {
        title: "Software Dev Engineer Intern",
        company: "Amazon Web Services (AWS)",
        time: "May 2026 - Aug 2026",
        location: "Seattle, WA",
        img: "/work-experience/aws.gif",
        alt: "AWS",
        content: [
            "Built EventBridge-triggered AWS Lambda data pipelines in Java and TypeScript that hydrated ElastiCache for Redis with 850K records from API Gateway and S3 sources, using S3 as a fallback store.",
            "Extended an existing Lambda-based monitoring service in Java with a filtering layer backed by Redis lookups, suppressing false-positive alerts across 21M+ accounts and cutting on-call noise by 90%.",
            "Augmented the monitoring service in Java with tier-aware data prioritization, surfacing the cohort generating 98% of business-critical revenue and accelerating critical-incident response by 43%."
        ]
    },
    {
        title: "Software Engineer",
        company: "Tryandco",
        time: "Jun 2023 - Dec 2024",
        location: "Taipei, Taiwan",
        img: "/work-experience/tryandco.png",
        alt: "Tryandco",
        content: [
            "Developed back-end and web development solutions for 25+ projects using PHP (Laravel), MySQL, and Vue.js to build full-stack CMS platforms, resulting in a 45% improvement in clients’ workflow efficiency.",
            "Migrated 20+ EC2 workloads to AWS Lambda and leveraged unit-testing to improve system scalability and reduce infrastructure costs, achieving $2,000 in annual cost savings.",
            "Implemented 40+ serverless workflows using AWS Lambda, integrating REST APIs and testing with Postman, supporting up to 1,000 concurrent requests without downtime and improving 45% operational efficiency.",
            "Leveraged load balancing with AWS ALB and caching with ElastiCache for Redis to handle high traffic requests efficiently, improving system throughput by up to 40% and reducing database load by 37%."
        ]
    },
    {
        title: "Full Stack Engineer (Training Program)",
        company: "WeHelp",
        time: "Sep 2022 - Mar 2023",
        location: "Taipei, Taiwan",
        img: "/work-experience/wehelp.png",
        alt: "WeHelp",
        content: [
            "Built a full-stack e-commerce platform with Python (Flask) and MySQL, containerized with Docker and deployed on AWS EC2 behind an NGINX reverse proxy.",
            "Automated the CI/CD pipeline using GitHub Actions for build/test, pushing versioned images to Docker Hub, with Jenkins and AWS CodeDeploy handling deployment — cut deployment time by 55% and reduced failed releases by 40%.",
        ]
    },
    {
        title: "Backend Engineer",
        company: "Cathay Life Insurance Co., Ltd.",
        time: "Apr 2021 - Sep 2022",
        location: "Taipei, Taiwan",
        img: "/work-experience/cathay.webp",
        alt: "Cathay Life",
        content: [
            "Utilized Java (Spring Boot) and MySQL to build REST APIs for the internal system with integration testing, enhancing system performance by 30%.",
            "Programmed and deployed Java-based data migration batch jobs in an Agile environment, reducing transfer time for 10 million+ records of critical business data by 55%.",
            "Refactored legacy Java code into modular, unit-testable classes and redesigned the MySQL database schema, achieving 65% higher query performance for new modules to improve system reliability and enabled robust business intelligence reporting",
        ]
    },
];

export const projects = [
    {
        id: 1,
        title: "Predictive Multitask Learning for Streaming Code-Switching",
        description: "Built causal multitask transformer models that predict code-switching in streaming text before it happens. Using only the words seen so far, the models predict (1) whether the next token will switch languages and (2) how long the next same-language segment will last.",
        img: "/projects/predictive-multitask-learning-for-streaming-code-switching.jpeg",
        iconLists: [
            "/icons/python.svg",
            "/icons/pytorch.svg",
            "/icons/hugging-face.svg",
            "/icons/fastapi.svg",
            "/icons/javascript.svg",
            "/icons/react.svg",
            "/icons/docker.svg",
        ],
        link: "https://github.com/sand050965/predictive-multitask-learning-for-streaming-code-switching",
    },
    {
        id: 2,
        title: "Chatflow",
        description: "Architectured and load-tested a distributed real-time chat system.",
        img: "/projects/chatflow.jpeg",
        iconLists: [
            "/icons/java.svg",
            "/icons/spring-boot.svg",
            "/icons/postgresql.svg",
            "/icons/redis.svg",
            "/icons/docker.svg",
            "/icons/aws.svg",
            "/icons/gradle.svg",
        ],
        link: "https://github.com/sand050965/chatflow",
    },
    {
        id: 3,
        title: "PipelineForge",
        description: "Developed a distributed CI/CD pipeline execution system.",
        img: "/projects/pipeline-forge.jpeg",
        iconLists: [
            "/icons/java.svg",
            "/icons/spring-boot.svg",
            "/icons/postgresql.svg",
            "/icons/redis.svg",
            "/icons/docker.svg",
            "/icons/kubernetes.svg",
            "/icons/helm.svg",
            "/icons/grafana.svg",
            "/icons/gradle.svg",
            "/icons/github-actions.svg",
        ],
        link: "https://github.com/sand050965/pipeline-forge",
    },
    {
        id: 4,
        title: "Mini Room",
        description: "Crafted a full-stack real-time video conferencing system that supports multi-user video calls and instant messaging.",
        img: "/projects/mini-room.gif",
        iconLists: [
            "/icons/nodedotjs.svg",
            "/icons/expressdotjs.svg",
            "/icons/socketdotio.svg",
            "/icons/webrtc.svg",
            "/icons/javascript.svg",
            "/icons/mongodb.svg",
            "/icons/docker.svg",
            "/icons/aws.svg",
            "/icons/npm.svg",
            "/icons/jenkins.svg",
        ],
        link: "https://github.com/sand050965/mini-room",
    },
    {
        id: 5,
        title: "Hand Tracking Canvas",
        description: "Developed a desktop drawing application enabling touchless drawing via real-time hand gesture recognition.",
        img: "/projects/hand-tracking-canvas.gif",
        iconLists: [
            "/icons/python.svg",
            "/icons/opencv.svg",
            "/icons/mediapipe.svg",
            "/icons/flask.svg",
            "/icons/javascript.svg",
            "/icons/docker.svg",
            "/icons/aws.svg",
        ],
        link: "https://github.com/sand050965/hand-tracking-canvas",
    },
    {
        id: 6,
        title: "Taipei Day Trip",
        description: "Built an e-commerce tourism platform enabling users to discover attractions, plan itineraries, and book one-day tours in Taipei with integrated booking and payment features.",
        img: "/projects/taipei-day-trip.gif",
        iconLists: [
            "/icons/python.svg",
            "/icons/flask.svg",
            "/icons/javascript.svg",
            "/icons/html5.svg",
            "/icons/css.svg",
            "/icons/mysql.svg",
            "/icons/docker.svg",
            "/icons/aws.svg",
        ],
        link: "https://github.com/sand050965/taipei-day-trip",
    },
];

export const techStacks = [
    {
        title: "Languages",
        items: [
            { name: "Java", img: "/icons/java.svg" },
            { name: "Python", img: "/icons/python.svg" },
            { name: "Node.js", img: "/icons/nodedotjs.svg" },
            { name: "PHP", img: "/icons/php.svg" },
            { name: "JavaScript", img: "/icons/javascript.svg" },
            { name: "TypeScript", img: "/icons/typescript.svg" },
            { name: "HTML", img: "/icons/html5.svg" },
            { name: "CSS", img: "/icons/css.svg" },
        ]
    },
    {
        title: "Frameworks",
        items: [
            // Backend Frameworks
            { name: "Spring Boot", img: "/icons/spring-boot.svg" },
            { name: "FastAPI", img: "/icons/fastapi.svg" },
            { name: "Flask", img: "/icons/flask.svg" },
            { name: "Laravel", img: "/icons/laravel.svg" },
            { name: "Express.js", img: "/icons/expressdotjs.svg" },

            // Frontend Frameworks
            { name: "React", img: "/icons/react.svg" },
            { name: "Next.js", img: "/icons/nextdotjs.svg" },
            { name: "Vue.js", img: "/icons/vue.svg" },
            { name: "Nuxt", img: "/icons/nuxt.svg" },

            // CSS Framework
            { name: "Tailwind CSS", img: "/icons/tailwind-css.svg" },
        ]
    },
    {
        title: "Databases & Messaging",
        items: [
            // Relational (SQL)
            { name: "MySQL", img: "/icons/mysql.svg" },
            { name: "PostgreSQL", img: "/icons/postgresql.svg" },
            { name: "SQLite", img: "/icons/sqlite.svg" },

            // NoSQL (Document)
            { name: "DynamoDB", img: "/icons/dynamodb.svg" },
            { name: "MongoDB", img: "/icons/mongodb.svg" },

            // In-Memory / Cache
            { name: "Redis", img: "/icons/redis.svg" },

            // Messaging
            { name: "RabbitMQ", img: "/icons/rabbitmq.svg" },
        ]
    },
    {
        title: "Cloud & DevOps",
        items: [
            // Cloud Services
            { name: "Amazon Web Services (AWS)", img: "/icons/aws.svg" },
            { name: "Cloudflare", img: "/icons/cloudflare.svg" },
            { name: "Vercel", img: "/icons/vercel.svg" },

            // Containerization & Orchestration
            { name: "Docker", img: "/icons/docker.svg" },
            { name: "Kubernetes", img: "/icons/kubernetes.svg" },
            { name: "Helm", img: "/icons/helm.svg" },

            // CI/CD & DevOps
            { name: "Jenkins", img: "/icons/jenkins.svg" },
            { name: "NGINX", img: "/icons/nginx.svg" },

            // Monitoring
            { name: "Grafana", img: "/icons/grafana.svg" },
        ]
    },
    {
        title: "Real-Time Communication",
        items: [
            { name: "WebRTC", img: "/icons/webrtc.svg" },
            { name: "Socket.io", img: "/icons/socketdotio.svg" },
        ]
    },
    {
        title: "Machine Learning",
        items: [
            { name: "PyTorch", img: "/icons/pytorch.svg" },
            { name: "OpenCV", img: "/icons/opencv.svg" },
            { name: "MediaPipe", img: "/icons/mediapipe.svg" },
            { name: "Hugging Face", img: "/icons/hugging-face.svg" },
        ]
    },
    {
        title: "Developer Tools",
        items: [
            { name: "Git", img: "/icons/git.svg" },
            { name: "GitHub", img: "/icons/github.svg" },
            { name: "Gradle", img: "/icons/gradle.svg" },
            { name: "Apache Maven", img: "/icons/apache-maven.svg" },
            { name: "npm", img: "/icons/npm.svg" },
            { name: "Vite", img: "/icons/vite.svg" },
            { name: "Postman", img: "/icons/postman.svg" },
            { name: "Figma", img: "/icons/figma.svg" },
        ]
    },
    {
        title: "AI Tools & Agents",
        items: [
            // Conversational AI
            { name: "Claude", img: "/icons/claude.svg" },
            { name: "ChatGPT", img: "/icons/chatgpt.svg" },

            // Coding Agents
            { name: "Claude Code", img: "/icons/claude-code.svg" },
            { name: "Codex", img: "/icons/codex.svg" },

            // Self-Hosted Agents
            { name: "OpenClaw", img: "/icons/openclaw.svg" },
            { name: "Hermes Agent", img: "/icons/hermes-agent.svg" },

            // Local Model Runtimes
            { name: "Ollama", img: "/icons/ollama.svg" },
        ]
    },
];

export const socialMedia = [
    {
        id: 1,
        img: "/social-media/github.svg",
        link: "https://github.com/sand050965"
    },
    {
        id: 2,
        img: "/social-media/linkedin.svg",
        link: "https://www.linkedin.com/in/blake-yang-0a91aa228/"
    },
    {
        id: 3,
        img: "/social-media/medium.svg",
        link: "https://medium.com/@sand050965"
    },
];
