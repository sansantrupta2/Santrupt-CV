import React from "react";
import { PERSONAL_INFO, EXPERIENCE_HISTORY, PROJECTS, ACHIEVEMENTS } from "../data/resumeData";
import { ModerLogo, AccentureLogo, TCSLogo, VSSUTLogo, RavenshawLogo } from "./BrandLogos";
import { Printer, X } from "lucide-react";

interface PrintableResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrintableResumeModal: React.FC<PrintableResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const getCompanyLogo = (company: string) => {
    if (company.includes("Moder")) return <ModerLogo />;
    if (company.includes("Accenture")) return <AccentureLogo />;
    if (company.includes("Tata") || company.includes("TCS")) return <TCSLogo />;
    return null;
  };

  const getUniLogo = (inst: string) => {
    if (inst.includes("Veer") || inst.includes("VSSUT")) return <VSSUTLogo />;
    if (inst.includes("Ravenshaw")) return <RavenshawLogo />;
    return null;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs p-4 sm:p-6 flex justify-center items-start">
      <div className="bg-white text-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden my-6 border border-slate-200 print:shadow-none print:border-none print:my-0 print:rounded-none">
        {/* Control Bar */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800 print:hidden">
          <div className="flex items-center space-x-2">
            <Printer className="w-5 h-5 text-indigo-400" />
            <h2 className="font-extrabold text-sm sm:text-base">Formal Resume View & PDF Export</h2>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Download PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document */}
        <div className="p-8 sm:p-12 space-y-6 font-sans text-slate-800 leading-relaxed text-xs sm:text-sm bg-white">
          {/* Resume Header */}
          <div className="border-b-2 border-slate-900 pb-4 text-center">
            <h1 className="text-3xl font-black uppercase tracking-tight text-slate-900">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-sm font-extrabold text-indigo-700 mt-1">
              {PERSONAL_INFO.title}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-slate-600 mt-2">
              <span>{PERSONAL_INFO.location}</span>
              <span>•</span>
              <span>{PERSONAL_INFO.phone}</span>
              <span>•</span>
              <span>{PERSONAL_INFO.email}</span>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-xs leading-relaxed text-slate-700 font-medium">
              {PERSONAL_INFO.summary}
            </p>
          </div>

          {/* Core Competencies */}
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
              Core Competencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
              <div>
                <strong className="text-slate-900">Backend:</strong> Java, Spring Boot, Spring MVC, Spring Data JPA, Hibernate, REST APIs, Microservices
              </div>
              <div>
                <strong className="text-slate-900">AWS & Cloud:</strong> ECS Cluster, EC2, Lambda, VPC, Subnets, Route 53, NACL, SQS, SNS, S3, CloudWatch
              </div>
              <div>
                <strong className="text-slate-900">DevOps & CI/CD:</strong> Docker, Jenkins, GitHub Actions, Terraform, Maven, SonarQube, Jira
              </div>
              <div>
                <strong className="text-slate-900">AI & Architecture:</strong> Event-driven design, CQRS, Saga Pattern, RAG, LLM Integration, MCP Framework
              </div>
            </div>
          </div>

          {/* Key Achievements */}
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
              Key Achievements
            </h2>
            <ul className="list-disc list-inside space-y-1 text-xs text-slate-700 font-medium">
              {ACHIEVEMENTS.map((ach) => (
                <li key={ach.id}>
                  <strong className="text-slate-900">{ach.title}:</strong> {ach.details}
                </li>
              ))}
            </ul>
          </div>

          {/* Professional Experience */}
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-3">
              Professional Experience
            </h2>

            <div className="space-y-4">
              {EXPERIENCE_HISTORY.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-extrabold text-slate-900">
                    <div className="flex items-center space-x-2">
                      <span>{exp.role} | <span className="text-indigo-800">{exp.company}</span></span>
                      {getCompanyLogo(exp.company)}
                    </div>
                    <span className="font-mono text-[11px] text-slate-600">{exp.period}</span>
                  </div>
                  <p className="text-[11px] italic text-slate-600 font-medium">{exp.location}</p>

                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-700 pt-1 font-medium">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="leading-relaxed">
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Projects */}
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
              Selected Projects
            </h2>

            <div className="space-y-2 text-xs">
              {PROJECTS.map((p) => (
                <div key={p.id}>
                  <div className="font-extrabold text-slate-900 flex items-center space-x-2">
                    <span>{p.title} | <span className="font-medium italic">{p.company}</span></span>
                    {getCompanyLogo(p.company)}
                  </div>
                  <p className="text-slate-700 text-[11px] font-medium">{p.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                Education
              </h2>
              <div className="space-y-2 text-xs">
                {PERSONAL_INFO.education.map((edu, idx) => (
                  <div key={idx} className="flex items-start justify-between">
                    <div>
                      <p className="font-bold text-slate-900">{edu.degree}</p>
                      <p className="text-[11px] text-slate-600">{edu.institution} | {edu.year}</p>
                    </div>
                    {getUniLogo(edu.institution)}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                Languages
              </h2>
              <div className="space-y-1 text-xs">
                {PERSONAL_INFO.languages.map((l) => (
                  <p key={l.name} className="text-slate-800 font-medium">
                    <strong className="text-slate-900">{l.name}:</strong> {l.proficiency}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
