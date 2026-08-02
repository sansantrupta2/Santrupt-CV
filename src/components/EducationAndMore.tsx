import React from "react";
import { PERSONAL_INFO } from "../data/resumeData";
import { VSSUTLogo, RavenshawLogo } from "./BrandLogos";
import { GraduationCap, Languages, BookOpen, CheckCircle } from "lucide-react";

export const EducationAndMore: React.FC = () => {
  const getUniLogo = (inst: string) => {
    if (inst.includes("Veer") || inst.includes("VSSUT")) return <VSSUTLogo />;
    if (inst.includes("Ravenshaw")) return <RavenshawLogo />;
    return null;
  };

  return (
    <section id="education" className="py-12 sm:py-16 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center space-x-2 text-indigo-600 text-xs font-bold tracking-wider uppercase">
              <GraduationCap className="w-4 h-4" />
              <span>Academic Credentials</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Education & Academic Background
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PERSONAL_INFO.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-5 hover:border-slate-300 transition-all shadow-2xs"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    {getUniLogo(edu.institution)}
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-base">{edu.degree}</h3>
                  <p className="text-xs text-indigo-700 font-bold mt-1">{edu.institution}</p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">{edu.location} • Passed {edu.year}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Languages & Professional Stance Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-2 text-indigo-600 text-xs font-bold tracking-wider uppercase">
              <Languages className="w-4 h-4" />
              <span>Languages & Soft Skills</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Communication
            </h2>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xs">
              <div>
                <h3 className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider">
                  Languages Spoken:
                </h3>
                <div className="space-y-3">
                  {PERSONAL_INFO.languages.map((lang) => (
                    <div key={lang.name} className="flex items-center justify-between text-sm">
                      <span className="font-bold text-slate-800">{lang.name}</span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-white text-slate-700 border border-slate-200 font-semibold shadow-2xs">
                        {lang.proficiency}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-2 text-xs text-slate-700 font-medium">
                <p className="font-bold text-slate-900 text-sm">Professional Strengths:</p>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Production Incident Ownership & SLA Compliance</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Cross-functional Team Collaboration & Mentorship</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Agile / Scrum Sprint Execution (Jira, Confluence)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
