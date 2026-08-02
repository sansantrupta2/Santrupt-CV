import React from "react";
import { ACHIEVEMENTS } from "../data/resumeData";
import { ModerLogo, JavaLogo, SpringLogo, AwsLogo, GithubLogo } from "./BrandLogos";
import { Sparkles, Bot, Zap, TrendingUp } from "lucide-react";

export const KeyAchievements: React.FC = () => {
  return (
    <section id="achievements" className="py-12 sm:py-16 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center space-x-2 text-indigo-700 text-xs font-bold tracking-wider uppercase mb-2">
              <Sparkles className="w-4 h-4" />
              <span>High-Impact Engineering Highlights</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Key Achievements & AI Engineering
            </h2>
          </div>
          <div className="flex items-center space-x-2 mt-3 md:mt-0">
            <span className="text-xs font-semibold text-slate-500">Delivered at:</span>
            <ModerLogo />
          </div>
        </div>

        {/* Achievement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((ach) => {
            let Icon = Sparkles;
            let badgeBg = "bg-indigo-50 text-indigo-700 border-indigo-200";
            let metricColor = "text-indigo-700";

            if (ach.id === "ach-1") {
              Icon = Bot;
              badgeBg = "bg-cyan-50 text-cyan-700 border-cyan-200";
              metricColor = "text-cyan-700";
            } else if (ach.id === "ach-2") {
              Icon = Zap;
              badgeBg = "bg-emerald-50 text-emerald-700 border-emerald-200";
              metricColor = "text-emerald-700";
            } else if (ach.id === "ach-3") {
              Icon = TrendingUp;
              badgeBg = "bg-amber-50 text-amber-700 border-amber-200";
              metricColor = "text-amber-700";
            }

            return (
              <div
                key={ach.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 hover:border-slate-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl border ${badgeBg}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-white text-slate-700 border border-slate-200 shadow-2xs">
                      {ach.category}
                    </span>
                  </div>

                  <div className="mb-3">
                    <span className={`text-xl sm:text-2xl font-black tracking-tight block ${metricColor}`}>
                      {ach.metric}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-1">
                      {ach.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mb-4">
                    {ach.details}
                  </p>
                </div>

                {/* Tech Stack Badges */}
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs text-slate-500 mb-2 font-bold uppercase tracking-wider">Technologies:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {ach.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white text-slate-800 border border-slate-200 shadow-2xs"
                      >
                        {t}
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
