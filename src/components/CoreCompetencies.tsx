import React from "react";
import { SKILL_CATEGORIES } from "../data/resumeData";
import {
  JavaLogo,
  SpringLogo,
  AwsLogo,
  DockerLogo,
  JenkinsLogo,
  TerraformLogo,
  GithubLogo,
  AngularLogo,
  PostgresLogo,
  AwsEcsLogo,
  AwsLambdaLogo,
  AwsVpcLogo,
} from "./BrandLogos";
import { Server, Cloud, Cpu, GitBranch, Database, Layers } from "lucide-react";

export const CoreCompetencies: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");

  const categoryNames = ["All", ...SKILL_CATEGORIES.map((c) => c.category)];

  const filteredCategories = selectedCategory === "All"
    ? SKILL_CATEGORIES
    : SKILL_CATEGORIES.filter((c) => c.category === selectedCategory);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Server":
        return <Server className="w-5 h-5 text-indigo-600" />;
      case "Cloud":
        return <Cloud className="w-5 h-5 text-cyan-600" />;
      case "Cpu":
        return <Cpu className="w-5 h-5 text-emerald-600" />;
      case "GitBranch":
        return <GitBranch className="w-5 h-5 text-amber-600" />;
      case "Database":
        return <Database className="w-5 h-5 text-purple-600" />;
      default:
        return <Layers className="w-5 h-5 text-indigo-600" />;
    }
  };

  const getSkillLogo = (skillName: string) => {
    if (skillName.includes("Java")) return <JavaLogo className="w-4 h-4" />;
    if (skillName.includes("Spring")) return <SpringLogo className="w-4 h-4" />;
    if (skillName.includes("ECS")) return <AwsEcsLogo />;
    if (skillName.includes("Lambda")) return <AwsLambdaLogo />;
    if (skillName.includes("VPC")) return <AwsVpcLogo />;
    if (skillName.includes("AWS")) return <AwsLogo className="w-4 h-4" />;
    if (skillName.includes("Docker")) return <DockerLogo className="w-4 h-4" />;
    if (skillName.includes("Jenkins")) return <JenkinsLogo />;
    if (skillName.includes("Terraform")) return <TerraformLogo />;
    if (skillName.includes("GitHub")) return <GithubLogo className="w-4 h-4" />;
    if (skillName.includes("Angular")) return <AngularLogo className="w-4 h-4" />;
    if (skillName.includes("Postgres")) return <PostgresLogo />;
    return null;
  };

  return (
    <section id="skills" className="py-12 sm:py-16 bg-slate-50 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 text-indigo-600 text-xs font-bold tracking-wider uppercase mb-2">
            <Layers className="w-4 h-4" />
            <span>Technical Proficiency & Tooling</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Core Competencies & Stack Matrix
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium mt-2">
            12+ years of hands-on experience in Java microservices, AWS cloud architecture, DevOps, and modern AI automation frameworks.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categoryNames.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 shadow-2xs"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredCategories.map((catGroup) => (
            <div
              key={catGroup.category}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all"
            >
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-slate-100">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  {getCategoryIcon(catGroup.iconName)}
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">{catGroup.category}</h3>
                  <p className="text-xs text-slate-500 font-medium">Core proficiency & production experience</p>
                </div>
              </div>

              <div className="space-y-5">
                {catGroup.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <div className="flex items-center space-x-2">
                        {getSkillLogo(skill.name)}
                        <span className="font-bold text-slate-800">{skill.name}</span>
                        {skill.isPrimary && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold">
                            Primary Core
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-indigo-600 text-xs font-black">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>

                    {skill.description && (
                      <p className="text-xs text-slate-500 font-medium pt-0.5">{skill.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
