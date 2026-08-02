var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var RESUME_CONTEXT = `
Candidate Name: SANTRUPTA PRASAD DASH
Title: Senior Backend Engineer | Java | Spring Boot | AWS | Microservices
Location: Bhubaneswar, India
Phone: +91 7504244646
Email: santrupta3@gmail.com
Experience: 12+ years designing and supporting enterprise backend systems, microservices, and cloud-native applications.

PROFESSIONAL SUMMARY:
Senior Java, Spring Boot, and AWS Software Engineer with 12+ years of experience designing and supporting enterprise backend systems, microservices, and cloud-native applications. Strong hands-on proficiency in Java, Spring Boot, REST APIs, AWS, Terraform, Docker, and CI/CD. Experienced in production support, distributed patterns, AI-assisted engineering, RAG proof-of-concepts, and MCP-based automation. Currently working with Moder India Solutions Pvt. Ltd. since November 2023.

CORE COMPETENCIES:
- Backend: Java, Spring Boot, Spring MVC, Spring Data JPA, Hibernate, REST APIs, Microservices, Reactive Programming
- AWS & Cloud: ECS Cluster, EC2, Lambda, VPC, Subnets, Route 53, NACL, SQS, SNS, S3, API Gateway, CloudWatch, Terraform
- DevOps & Tooling: Dockerfile, Docker, Jenkins, GitHub, CI/CD, Maven, SonarQube, Jira, ELK Stack
- Architecture & AI: Event-driven design, CQRS, Saga Pattern, RAG, LLM Integration, MCP (Model Context Protocol) Framework, GitHub Copilot
- Databases: SQL, Oracle, MySQL, PostgreSQL
- Frontend: Angular, JavaScript
- Languages: English, Odia

KEY ACHIEVEMENTS:
1. Loss Mitigation Command Center Chatbot - RAG POC: Created a Retrieval-Augmented Generation proof of concept to retrieve contextual information and support command-center users in loss-mitigation workflows.
2. MCP Production Support Automation: Built MCP-framework automation for a weekly production-support task involving Jira Cloud file download, extraction, formatting, SQL generation from templates, and DBA portal submission.
3. Productivity Enhancement: Improved development productivity by approximately 25-30% using GitHub Copilot for faster implementation and unit-test assistance.

WORK HISTORY:
1. Senior Java / AWS Software Engineer | Moder India Solutions Pvt. Ltd. | Bhubaneswar / Remote (Nov 2023 - Present)
   - Design, develop, and support Java and Spring Boot backend services for enterprise mortgage and production-support systems.
   - Work with AWS ECS clusters, EC2, Lambda, VPC, subnets, Route 53, Network ACLs, and cloud networking components.
   - Use Dockerfiles, GitHub, CI/CD practices, and production monitoring tools to support containerized delivery and stable operations.
   - Created RAG and MCP automation proof-of-concepts covering command-center chatbot support and recurring production-support workflows.

2. Custom Software Engineering Specialist | Accenture | India (Mar 2022 - Nov 2023)
   - Worked as a Java full-stack and microservices developer on enterprise insurance implementation projects.
   - Developed and enhanced Spring Boot microservices using REST APIs and microservices design practices.
   - Supported EIS v20 delta implementation for an insurance client using API Gateway, service registry/discovery, and reactive programming.
   - Applied architectural patterns including Facade, CQRS, and Saga-style orchestration/choreography where applicable; used Jenkins, Docker, Git, SonarQube, Jira, and Maven.

3. IT Analyst C2 | Tata Consultancy Services (TCS) | India (Aug 2013 - Mar 2022)
   - Worked as a Java developer and front-end developer across enterprise web portals, employee self-service applications, and content-management systems.
   - Supplier Self Service Portal: Developed supplier-facing features using Angular, Spring Boot, microservices, dashboards, and Firebase-related integrations.
   - Employee Self Service Portal & Mobile Application: Built Spring Boot REST APIs from scratch and developed an Angular-based mobile application.
   - OpenText WEM and Solr: Configured search schema/configuration and implemented search filters, categorization, and sorting.
   - SLGI Advisor Site Migration: Supported migration from Vignette 7 CMS to WEM 8.1 content-management platform.

EDUCATION:
- Master of Computer Applications (MCA) | Veer Surendra Sai University of Technology (VSSUT), Burla (2013)
- Bachelor of Science (B.Sc.) | Ravenshaw University, Cuttack (2010)
- XIIth (2007) | Xth (2005)
`;
var aiClient = null;
function getGenAIClient() {
  if (aiClient) return aiClient;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  aiClient = new import_genai.GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
  return aiClient;
}
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use(import_express.default.json({ limit: "5mb" }));
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", candidate: "Santrupta Prasad Dash" });
  });
  const handleChatRequest = async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message string is required." });
      }
      const ai = getGenAIClient();
      if (!ai) {
        const lower = message.toLowerCase();
        let reply = "";
        if (lower.includes("moder") || lower.includes("current")) {
          reply = "At Moder India Solutions Pvt. Ltd. (Nov 2023 - Present), Santrupta serves as a Senior Java/AWS Software Engineer. He develops Spring Boot microservices for enterprise mortgage and production support systems, manages AWS ECS, EC2, Lambda, and networking (VPC/Route 53), and built automated RAG POCs and MCP workflow integrations.";
        } else if (lower.includes("accenture")) {
          reply = "At Accenture (Mar 2022 - Nov 2023), Santrupta was a Custom Software Engineering Specialist. He worked on enterprise insurance microservices (EIS v20 delta), implementing API Gateways, CQRS, Saga distributed transaction patterns, and reactive microservices.";
        } else if (lower.includes("tcs") || lower.includes("tata")) {
          reply = "At Tata Consultancy Services (Aug 2013 - Mar 2022, 8.5+ years), Santrupta held the IT Analyst C2 role. He led full-stack development for Supplier & Employee Self-Service portals using Angular & Spring Boot, and configured OpenText WEM / Solr search platforms.";
        } else if (lower.includes("aws") || lower.includes("cloud") || lower.includes("ecs") || lower.includes("lambda")) {
          reply = "Santrupta has extensive AWS experience including ECS cluster deployment, EC2, Lambda serverless functions, VPC/Subnet design, Route 53, NACLs, SQS/SNS messaging, S3, API Gateway, and CloudWatch metrics & logging.";
        } else if (lower.includes("java") || lower.includes("spring") || lower.includes("microservice")) {
          reply = "Santrupta possesses 12+ years of core Java & Spring Boot experience, including Spring Data JPA, Hibernate, RESTful API design, Microservices architecture, reactive programming, CQRS, and Saga design patterns.";
        } else if (lower.includes("rag") || lower.includes("mcp") || lower.includes("ai") || lower.includes("copilot")) {
          reply = "Santrupta is at the forefront of AI-assisted software engineering. He developed an AI-powered RAG proof-of-concept chatbot for Loss Mitigation Command Center users and built Model Context Protocol (MCP) production support automation that reduced weekly DBA portal submission effort.";
        } else if (lower.includes("contact") || lower.includes("email") || lower.includes("phone") || lower.includes("reach") || lower.includes("hire")) {
          reply = "You can reach Santrupta directly via email at santrupta3@gmail.com or by phone at +91 7504244646. He is based in Bhubaneswar, Odisha, India and is open to technical leadership and senior engineering roles.";
        } else if (lower.includes("education") || lower.includes("degree") || lower.includes("vssut") || lower.includes("ravenshaw")) {
          reply = "Santrupta holds a Master of Computer Applications (MCA) from Veer Surendra Sai University of Technology (VSSUT, Burla, 2013) and a Bachelor of Science (B.Sc.) from Ravenshaw University (Cuttack, 2010).";
        } else {
          reply = `Santrupta Prasad Dash is a Senior Java & AWS Backend Engineer with 12+ years of enterprise experience. Regarding "${message.slice(0, 40)}...", he brings deep expertise in Spring Boot microservices, AWS cloud infrastructure (ECS/Lambda/VPC), RAG/MCP AI automation, and CI/CD pipelines. Contact him at santrupta3@gmail.com.`;
        }
        return res.json({ reply, source: "context_engine" });
      }
      const systemInstruction = `You are the official AI Career Assistant for Santrupta Prasad Dash, a Senior Backend Engineer with 12+ years of experience.
Your goal is to answer questions from recruiters, engineering managers, and clients about Santrupta's skills, experience, projects, achievements, and availability.

Strict Rules:
1. Base all facts on Santrupta's resume details provided below.
2. Be polite, professional, concise, enthusiastic, and highly articulate.
3. Highlight his 12+ years of expertise in Java, Spring Boot, AWS, Microservices architecture, RAG POCs, and MCP automation.
4. If asked about contact info, mention email: santrupta3@gmail.com, phone: +91 7504244646, and location: Bhubaneswar, India.
5. If asked something unrelated to Santrupta's resume or background, gracefully redirect back to Santrupta's engineering profile.

RESUME DATA:
${RESUME_CONTEXT}
`;
      const contents = [];
      if (Array.isArray(history)) {
        for (const item of history) {
          if (item.role && item.text) {
            contents.push({
              role: item.role === "user" ? "user" : "model",
              parts: [{ text: item.text }]
            });
          }
        }
      }
      contents.push({
        role: "user",
        parts: [{ text: message }]
      });
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7
        }
      });
      const replyText = response.text || "I'm happy to help with questions regarding Santrupta Prasad Dash's engineering background.";
      return res.json({ reply: replyText });
    } catch (error) {
      console.error("Error in AI chat endpoint:", error);
      return res.status(500).json({
        error: "Failed to generate AI response",
        details: error?.message || "Unknown error"
      });
    }
  };
  app.post("/api/chat", handleChatRequest);
  app.post("/api/ai/chat", handleChatRequest);
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
