import { ExperienceItem, ProjectItem, AchievementItem, SkillCategory } from "../types";

export const PERSONAL_INFO = {
  name: "Santrupta Prasad Dash",
  title: "Senior Backend Engineer",
  subTitle: "Java | Spring Boot | AWS | Microservices",
  location: "Bhubaneswar, India",
  phone: "+91 7504244646",
  phoneRaw: "7504244646",
  email: "santrupta3@gmail.com",
  yearsExperience: "12+",
  status: "Senior Java / AWS Software Engineer at Moder India Solutions Pvt. Ltd.",
  summary:
    "Senior Java, Spring Boot and AWS Software Engineer with 12+ years of experience designing and supporting enterprise backend systems, microservices and cloud-native applications. Strong hands-on proficiency in Java, Spring Boot, REST APIs, AWS, Terraform, Docker and CI/CD. Experienced in production support, distributed patterns, AI-assisted engineering, RAG proof-of-concepts and MCP-based automation.",
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Veer Surendra Sai University of Technology (VSSUT)",
      location: "Burla, India",
      year: "2013",
    },
    {
      degree: "Bachelor of Science (B.Sc.)",
      institution: "Ravenshaw University",
      location: "Cuttack, India",
      year: "2010",
    },
    {
      degree: "Higher Secondary (XIIth)",
      institution: "State Board",
      location: "India",
      year: "2007",
    },
    {
      degree: "Secondary School (Xth)",
      institution: "State Board",
      location: "India",
      year: "2005",
    },
  ],
  languages: [
    { name: "English", proficiency: "Full Professional / Working" },
    { name: "Odia", proficiency: "Native / Bilingual" },
  ],
};

export const AI_SUGGESTED_QUESTIONS = [
  "What is Santrupta's experience with Java & Spring Boot?",
  "Tell me about Santrupta's work at Moder India Solutions.",
  "What AWS cloud services does Santrupta specialize in?",
  "How did Santrupta implement RAG and MCP automation?",
  "What was Santrupta's role at Accenture and TCS?",
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-1",
    title: "Loss Mitigation Chatbot - RAG POC",
    category: "AI & Innovation",
    metric: "Instant Context Retrieval",
    description: "Retrieval-Augmented Generation proof of concept for command-center support teams.",
    details:
      "Engineered a Retrieval-Augmented Generation (RAG) prototype to intelligently search and retrieve contextual loss-mitigation documentation, reducing support inquiry response times and empowering command-center agents.",
    tech: ["Java", "Spring Boot", "RAG", "LLM Integration", "Vector Search", "AWS"],
  },
  {
    id: "ach-2",
    title: "MCP Production Support Automation",
    category: "Automation & Productivity",
    metric: "100% Weekly Process Automation",
    description: "Automated Jira Cloud file download, data extraction, SQL generation & DBA submission.",
    details:
      "Built a custom Model Context Protocol (MCP) framework solution that automates recurring weekly production support tasks. It downloads Jira attachments, extracts data, formats SQL statements from predefined templates, and submits requests to the DBA portal automatically.",
    tech: ["MCP Framework", "Spring Boot", "Jira Cloud API", "SQL", "Automation"],
  },
  {
    id: "ach-3",
    title: "25-30% Productivity Boost with GitHub Copilot",
    category: "Engineering Impact",
    metric: "25-30% Speedup",
    description: "Accelerated implementation & unit testing through AI-assisted engineering.",
    details:
      "Pioneered AI-assisted coding practices across the team using GitHub Copilot, dramatically speeding up repetitive boilerplate creation, unit testing assistance, and complex backend logic refactoring.",
    tech: ["GitHub Copilot", "Java", "Spring Boot", "JUnit", "Prompting"],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Backend Development",
    iconName: "Server",
    skills: [
      { name: "Java", level: 95, isPrimary: true, description: "12+ years enterprise core Java & modern features" },
      { name: "Spring Boot", level: 95, isPrimary: true, description: "Microservice architecture, REST, Security & Data JPA" },
      { name: "Spring MVC & JPA", level: 90, isPrimary: true, description: "Object Relational Mapping & Hibernate" },
      { name: "REST APIs", level: 95, isPrimary: true, description: "RESTful architecture, API Gateway & Swagger/OpenAPI" },
      { name: "Microservices", level: 92, isPrimary: true, description: "Decoupled services, circuit breakers & service discovery" },
      { name: "Reactive Programming", level: 82, isPrimary: false, description: "Non-blocking event streams in Spring WebFlux" },
    ],
  },
  {
    category: "AWS & Cloud Infrastructure",
    iconName: "Cloud",
    skills: [
      { name: "AWS ECS Clusters", level: 90, isPrimary: true, description: "Container management and serverless container orchestration" },
      { name: "AWS EC2 & VPC", level: 88, isPrimary: true, description: "Networking, Subnets, Route 53, NACL security" },
      { name: "AWS Lambda & Serverless", level: 85, isPrimary: true, description: "Event-driven compute & API integration" },
      { name: "AWS Messaging (SQS / SNS)", level: 90, isPrimary: true, description: "Asynchronous queuing and topic distribution" },
      { name: "AWS S3 & CloudWatch", level: 88, isPrimary: false, description: "Storage, log aggregation & infrastructure monitoring" },
      { name: "Terraform", level: 80, isPrimary: false, description: "Infrastructure as Code for cloud provisioning" },
    ],
  },
  {
    category: "Architecture & AI Engineering",
    iconName: "Cpu",
    skills: [
      { name: "RAG & LLM Integration", level: 88, isPrimary: true, description: "Retrieval-Augmented Generation & Vector databases" },
      { name: "MCP Framework", level: 88, isPrimary: true, description: "Model Context Protocol for automated tool execution" },
      { name: "GitHub Copilot", level: 92, isPrimary: true, description: "AI-assisted pair programming & unit testing" },
      { name: "Event-Driven Architecture", level: 90, isPrimary: true, description: "Asynchronous event producer/consumer systems" },
      { name: "CQRS & Saga Pattern", level: 88, isPrimary: true, description: "Command Query Responsibility Segregation & Saga orchestrations" },
    ],
  },
  {
    category: "DevOps & Tooling",
    iconName: "GitBranch",
    skills: [
      { name: "Docker & Containerization", level: 90, isPrimary: true, description: "Dockerfile creation, multi-stage builds, container delivery" },
      { name: "CI/CD & Jenkins", level: 88, isPrimary: true, description: "Automated pipeline triggers & build deployments" },
      { name: "GitHub & Version Control", level: 92, isPrimary: false, description: "Git workflows, branch strategies & code reviews" },
      { name: "Maven & Build Tools", level: 90, isPrimary: false, description: "Dependency management & plugin configs" },
      { name: "SonarQube & Code Quality", level: 85, isPrimary: false, description: "Static code analysis & security scan compliance" },
      { name: "ELK Stack & Jira", level: 85, isPrimary: false, description: "Elasticsearch, Logstash, Kibana log analysis & task tracking" },
    ],
  },
  {
    category: "Databases & Web",
    iconName: "Database",
    skills: [
      { name: "SQL & Relational Databases", level: 92, isPrimary: true, description: "Complex queries, performance tuning & indexing" },
      { name: "PostgreSQL & Oracle", level: 90, isPrimary: true, description: "Enterprise relational schemas & Stored Procedures" },
      { name: "MySQL", level: 88, isPrimary: false, description: "Data modeling & relational backend persistence" },
      { name: "Angular & JavaScript", level: 80, isPrimary: false, description: "Front-end portal creation & Angular single page apps" },
      { name: "OpenText WEM & Solr", level: 82, isPrimary: false, description: "Enterprise search configuration & CMS migrations" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "Loss Mitigation Command Center Chatbot (RAG POC)",
    company: "Moder India Solutions Pvt. Ltd.",
    type: "AI/RAG",
    period: "Recent Project",
    featured: true,
    description:
      "Engineered an AI-powered Retrieval-Augmented Generation (RAG) proof of concept designed for loss-mitigation command center operators. The system ingests complex mortgage loss-mitigation policy documentation, converts content into searchable vector embeddings, and delivers contextual answer retrieval for customer support agents.",
    keyHighlights: [
      "Built vector retrieval pipeline for rapid context fetching from policy manuals.",
      "Integrated LLM prompt templates to ensure compliance and accuracy in responses.",
      "Substantially reduced handling time for complex mortgage loss mitigation cases.",
    ],
    techStack: ["Java", "Spring Boot", "RAG", "LLM Integration", "Vector Embeddings", "AWS ECS", "Python"],
  },
  {
    id: "proj-2",
    title: "MCP Production Support Automation",
    company: "Moder India Solutions Pvt. Ltd.",
    type: "Automation/MCP",
    period: "Recent Project",
    featured: true,
    description:
      "Designed and implemented a Model Context Protocol (MCP) framework solution that automates a recurring, labor-intensive weekly production support process. The automation handles Jira Cloud file downloads, parses data attachments, generates SQL scripts from predefined templates, and submits DBA portal requests automatically.",
    keyHighlights: [
      "Transformed a manual multi-step weekly task into a single-click or scheduled automated workflow.",
      "Built Jira Cloud API integrations and template-driven SQL parsing routines.",
      "Eliminated manual human errors during DBA portal request generation.",
    ],
    techStack: ["MCP Framework", "Java", "Spring Boot", "Jira Cloud REST API", "SQL", "Automation"],
  },
  {
    id: "proj-3",
    title: "Enterprise Mortgage Backend Systems & AWS Cloud Infrastructure",
    company: "Moder India Solutions Pvt. Ltd.",
    type: "Cloud Backend",
    period: "Nov 2023 - Present",
    featured: true,
    description:
      "High-scale Java & Spring Boot backend services powering mortgage processing and production support workflows hosted on AWS cloud infrastructure. Configured ECS clusters, VPC subnets, Route 53, and strict NACL security policies.",
    keyHighlights: [
      "Engineered cloud-native backend microservices running on AWS ECS clusters.",
      "Configured SQS queues and SNS topics for event-driven asynchronous messaging.",
      "Managed CI/CD deployment pipelines using Docker containers, GitHub, and CloudWatch monitoring.",
    ],
    techStack: ["Java", "Spring Boot", "AWS ECS", "Lambda", "VPC", "Route 53", "SQS/SNS", "Docker", "CloudWatch"],
  },
  {
    id: "proj-4",
    title: "Enterprise Insurance Microservices & EIS v20 Implementation",
    company: "Accenture",
    type: "Microservices",
    period: "Mar 2022 - Nov 2023",
    description:
      "Full-stack and microservices engineering for major insurance implementation projects. Developed RESTful Spring Boot microservices incorporating Facade, CQRS, and Saga-style orchestration patterns.",
    keyHighlights: [
      "Supported EIS v20 delta implementation using API Gateway, service discovery, and reactive programming.",
      "Implemented distributed transaction management using Saga orchestration/choreography.",
      "Enforced static code quality scans with SonarQube and automated Jenkins CI/CD builds.",
    ],
    techStack: ["Java", "Spring Boot", "API Gateway", "CQRS", "Saga Pattern", "Reactive Programming", "SonarQube", "Jenkins"],
  },
  {
    id: "proj-5",
    title: "Supplier & Employee Self-Service Portals",
    company: "Tata Consultancy Services (TCS)",
    type: "Enterprise Web",
    period: "Aug 2013 - Mar 2022",
    description:
      "Developed enterprise web portals, self-service applications, and mobile backend REST APIs. Created supplier-facing Angular dashboards connected to Spring Boot microservices, along with OpenText WEM and Solr search schemas.",
    keyHighlights: [
      "Built Spring Boot REST APIs from scratch for Employee Self Service mobile and web applications.",
      "Configured OpenText WEM & Solr search index schema, custom filters, categorization, and sorting.",
      "Supported major CMS migration from Vignette 7 to WEM 8.1 platform.",
    ],
    techStack: ["Java", "Spring Boot", "Angular", "Firebase", "OpenText WEM", "Solr", "REST APIs", "Oracle/MySQL"],
  },
];

export const EXPERIENCE_HISTORY: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Senior Java / AWS Software Engineer",
    company: "Moder India Solutions Pvt. Ltd.",
    location: "Bhubaneswar / Remote",
    period: "Nov 2023 - Present",
    isCurrent: true,
    summary:
      "Leading backend design, cloud infrastructure, and AI-driven support automation for enterprise mortgage systems.",
    responsibilities: [
      "Design, develop, and support Java and Spring Boot backend microservices for mortgage and production-support applications.",
      "Architect AWS infrastructure including ECS clusters, EC2, Lambda functions, VPC subnets, Route 53, NACLs, SQS, and CloudWatch.",
      "Enforce containerized delivery using Dockerfiles, GitHub CI/CD, and production observability tools.",
      "Pioneered RAG (Retrieval-Augmented Generation) and MCP (Model Context Protocol) automation proof-of-concepts to streamline command center support and Jira workflows.",
    ],
    techStack: ["Java", "Spring Boot", "AWS ECS", "Lambda", "VPC", "Route 53", "Docker", "RAG", "MCP Framework", "CI/CD"],
    architecturePatterns: ["Microservices", "Event-Driven", "RAG Pipeline", "MCP Tool Automation", "Containerized Delivery"],
  },
  {
    id: "exp-2",
    role: "Custom Software Engineering Specialist",
    company: "Accenture",
    location: "India",
    period: "Mar 2022 - Nov 2023",
    summary:
      "Developed high-availability Spring Boot microservices and enterprise insurance backend platforms.",
    responsibilities: [
      "Worked as a Java full-stack and microservices developer on enterprise insurance implementation projects.",
      "Enhanced Spring Boot microservices with REST APIs, reactive programming, and API Gateway routing.",
      "Supported EIS v20 delta implementation with service registry/discovery and resilient architecture.",
      "Applied design patterns including Facade, CQRS, and Saga-style orchestration/choreography for complex workflows.",
      "Utilized Jenkins, Docker, Git, SonarQube, Jira, and Maven for high-reliability CI/CD deployment.",
    ],
    techStack: ["Java", "Spring Boot", "Spring MVC", "Spring Data JPA", "API Gateway", "CQRS", "Saga Pattern", "Jenkins", "SonarQube"],
    architecturePatterns: ["CQRS", "Saga Orchestration", "Facade Pattern", "Reactive Streams", "Service Discovery"],
  },
  {
    id: "exp-3",
    role: "IT Analyst C2",
    company: "Tata Consultancy Services (TCS)",
    location: "India",
    period: "Aug 2013 - Mar 2022",
    summary:
      "9 years of full-lifecycle Java, Spring Boot, front-end, and enterprise web portal development.",
    responsibilities: [
      "Supplier Self Service Portal: Developed supplier-facing features using Angular, Spring Boot, microservices, interactive dashboards, and Firebase integrations.",
      "Employee Self Service Portal & Mobile App: Built core Spring Boot REST APIs from scratch and developed Angular-based mobile client interfaces.",
      "OpenText WEM and Solr: Configured search schemas, created custom faceted search filters, categorization, and sorting logic.",
      "SLGI Advisor Site Migration: Led content management platform migration from Vignette 7 CMS to WEM 8.1.",
    ],
    techStack: ["Java", "Spring Boot", "Angular", "REST APIs", "OpenText WEM", "Solr", "Firebase", "SQL", "Oracle"],
    architecturePatterns: ["RESTful API Design", "Faceted Search Indexing", "CMS Migration Architecture", "Full-Stack Web"],
  },
];
