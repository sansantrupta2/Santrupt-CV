import React from "react";
import { EXPERIENCE_HISTORY } from "../data/resumeData";
import { ModerLogo, AccentureLogo, TCSLogo } from "./BrandLogos";
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp, CheckCircle2 } from "lucide-react";

export const ExperienceTimeline: React.FC = () => {
  const [expandedId, setExpandedId] = React.useState<string>("exp-1");

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? "" : id);
  };

  const getCompanyLogo = (company: string) => {
    if (company.includes("Moder")) return <ModerLogo />;
    if (company.includes("Accenture")) return <AccentureLogo />;
    if (company.includes("Tata") || company.includes("TCS")) return <TCSLogo />;
    return null;
  };

  return (
    <section id="experience" className="py-12 sm:py-16 bg-slate-50 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-indigo-600 text-xs font-bold tracking-wider uppercase mb-2">
            <Briefcase className="w-4 h-4" />
            <span>12+ Years Enterprise Trajectory</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Professional Work Experience
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium mt-2">
            Extensive track record delivering backend microservices, AWS infrastructure, and enterprise software for leading global organizations.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-indigo-200 ml-3 sm:ml-8 space-y-8">
          {EXPERIENCE_HISTORY.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div key={item.id} className="relative pl-6 sm:pl-10 group">
                {/* Timeline Dot */}
                <div
                  className={`absolute -left-[17px] top-1.5 w-8 h-8 rounded-full border-4 border-slate-50 flex items-center justify-center transition-all ${
                    item.isCurrent
                      ? "bg-indigo-600 shadow-md shadow-indigo-200"
                      : "bg-slate-400 group-hover:bg-indigo-500 text-white"
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5 text-white" />
                </div>

                {/* Main Experience Card */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all">
                  <div
                    className="flex flex-col sm:flex-row sm:items-center justify-between cursor-pointer select-none gap-2"
                    onClick={() => toggleExpand(item.id)}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                          {item.role}
                        </h3>
                        {item.isCurrent && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                            Present Role
                          </span>
                        )}
                        <div className="inline-flex items-center">
                          {getCompanyLogo(item.company)}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600 mt-1 font-semibold">
                        <span className="text-indigo-700 font-extrabold">{item.company}</span>
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{item.location}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>{item.period}</span>
                        </span>
                      </div>
                    </div>

                    <button
                      className="self-end sm:self-center p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                      aria-label="Toggle details"
                    >
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-700 mt-3 font-semibold">
                    {item.summary}
                  </p>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="mt-6 pt-5 border-t border-slate-100 space-y-5 animate-fadeIn">
                      {/* Responsibilities */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                          Key Responsibilities & Deliverables:
                        </h4>
                        <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                          {item.responsibilities.map((resp, idx) => (
                            <li key={idx} className="flex items-start space-x-2.5">
                              <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Architecture Patterns */}
                      {item.architecturePatterns && (
                        <div>
                          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Architectural Patterns & Methodologies:
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {item.architecturePatterns.map((pat) => (
                              <span
                                key={pat}
                                className="px-2.5 py-1 rounded-md text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200"
                              >
                                {pat}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tech Stack */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                          Core Technology Stack:
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {item.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 rounded text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
