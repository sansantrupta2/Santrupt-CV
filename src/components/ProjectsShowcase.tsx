import React from "react";
import { PROJECTS } from "../data/resumeData";
import { ProjectItem } from "../types";
import { ModerLogo, AccentureLogo, TCSLogo } from "./BrandLogos";
import { FolderGit2, Star, Cpu, Zap, Cloud, Server, Globe, CheckCircle2 } from "lucide-react";

export const ProjectsShowcase: React.FC = () => {
  const [filterType, setFilterType] = React.useState<string>("All");

  const types = ["All", "AI/RAG", "Automation/MCP", "Cloud Backend", "Microservices", "Enterprise Web"];

  const filteredProjects = filterType === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.type === filterType);

  const getTypeBadge = (type: ProjectItem["type"]) => {
    switch (type) {
      case "AI/RAG":
        return {
          icon: <Cpu className="w-3.5 h-3.5" />,
          color: "bg-cyan-50 text-cyan-800 border-cyan-200",
        };
      case "Automation/MCP":
        return {
          icon: <Zap className="w-3.5 h-3.5" />,
          color: "bg-emerald-50 text-emerald-800 border-emerald-200",
        };
      case "Cloud Backend":
        return {
          icon: <Cloud className="w-3.5 h-3.5" />,
          color: "bg-indigo-50 text-indigo-800 border-indigo-200",
        };
      case "Microservices":
        return {
          icon: <Server className="w-3.5 h-3.5" />,
          color: "bg-amber-50 text-amber-800 border-amber-200",
        };
      default:
        return {
          icon: <Globe className="w-3.5 h-3.5" />,
          color: "bg-purple-50 text-purple-800 border-purple-200",
        };
    }
  };

  const getCompanyLogo = (company: string) => {
    if (company.includes("Moder")) return <ModerLogo />;
    if (company.includes("Accenture")) return <AccentureLogo />;
    if (company.includes("Tata") || company.includes("TCS")) return <TCSLogo />;
    return null;
  };

  return (
    <section id="projects" className="py-12 sm:py-16 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center space-x-2 text-indigo-600 text-xs font-bold tracking-wider uppercase mb-2">
              <FolderGit2 className="w-4 h-4" />
              <span>Proven Deliverables</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Selected Professional Projects
            </h2>
          </div>
          <p className="text-sm text-slate-600 font-medium max-w-md mt-2 md:mt-0">
            Real-world enterprise backend implementations, AI proof-of-concepts, and production-support automations.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-8">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filterType === t
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((proj) => {
            const badge = getTypeBadge(proj.type);
            return (
              <div
                key={proj.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:shadow-md hover:border-slate-300 transition-all group"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold border ${badge.color}`}>
                      {badge.icon}
                      <span>{proj.type}</span>
                    </span>
                    <div className="flex items-center space-x-1.5">
                      {getCompanyLogo(proj.company)}
                    </div>
                  </div>

                  {/* Title & Featured */}
                  <div className="mb-3">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors flex items-center space-x-2">
                      <span>{proj.title}</span>
                      {proj.featured && (
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500 inline" title="Featured Project" />
                      )}
                    </h3>
                    <p className="text-xs text-indigo-600 font-bold mt-0.5">{proj.period} • {proj.company}</p>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-4">
                    {proj.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-2 mb-6">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Key Deliverables:</p>
                    {proj.keyHighlights.map((hl, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 mt-0.5 shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Footer */}
                <div className="pt-4 border-t border-slate-200">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white text-slate-800 border border-slate-200 shadow-2xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
