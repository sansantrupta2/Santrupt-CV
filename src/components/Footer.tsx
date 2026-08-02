import React from "react";
import { PERSONAL_INFO } from "../data/resumeData";
import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 text-xs py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-800">
          {/* Left Brand */}
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-base font-bold text-white">{PERSONAL_INFO.name}</h3>
            <p className="text-slate-400 font-medium">{PERSONAL_INFO.title} • 12+ Years Enterprise Experience</p>
          </div>

          {/* Quick Contact Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-300 font-semibold">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-cyan-400 transition-colors flex items-center space-x-1.5">
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>{PERSONAL_INFO.email}</span>
            </a>
            <a href={`tel:${PERSONAL_INFO.phoneRaw}`} className="hover:text-emerald-400 transition-colors flex items-center space-x-1.5">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>{PERSONAL_INFO.phone}</span>
            </a>
            <div className="flex items-center space-x-1.5">
              <MapPin className="w-4 h-4 text-indigo-400" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 transition-all flex items-center space-x-1.5 font-bold"
            title="Back to Top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-slate-400 text-[11px] gap-2 font-medium">
          <p>© {new Date().getFullYear()} Santrupta Prasad Dash. All rights reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Built with React, Tailwind CSS & Express Gemini AI</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
