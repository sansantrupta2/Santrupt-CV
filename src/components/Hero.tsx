import React from "react";
import { PERSONAL_INFO } from "../data/resumeData";
import {
  ModerLogo,
  AccentureLogo,
  TCSLogo,
  JavaLogo,
  SpringLogo,
  AwsLogo,
  DockerLogo,
  JenkinsLogo,
  TerraformLogo,
  GithubLogo,
} from "./BrandLogos";
import {
  Mail,
  Phone,
  MapPin,
  Bot,
  FileText,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Cloud,
  CheckCircle2,
  Sparkles,
  Copy,
  Check,
} from "lucide-react";

interface HeroProps {
  onOpenAiChat: () => void;
  onOpenPrintModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAiChat, onOpenPrintModal }) => {
  const [copiedEmail, setCopiedEmail] = React.useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="overview" className="relative bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900 pt-8 pb-14 sm:pt-12 sm:pb-20 overflow-hidden border-b border-slate-200">
      {/* Background ambient gradient glow shapes */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-cyan-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Info Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Status pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Available for Senior Java, Spring Boot & AWS Roles</span>
            </div>

            {/* Name & Title */}
            <div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
                {PERSONAL_INFO.name}
              </h1>
              <p className="mt-2 text-xl sm:text-3xl font-extrabold bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                {PERSONAL_INFO.title}
              </p>
              <p className="text-sm sm:text-base text-slate-600 font-semibold mt-1">
                {PERSONAL_INFO.subTitle}
              </p>
            </div>

            {/* Concise Bio */}
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-3xl font-medium">
              {PERSONAL_INFO.summary}
            </p>

            {/* Tech & Company Logos Row */}
            <div className="pt-2 pb-1 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Core Stack & Enterprise History:</p>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs text-xs font-bold text-slate-800">
                  <JavaLogo className="w-4 h-4" />
                  <span>Java</span>
                </div>
                <div className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs text-xs font-bold text-slate-800">
                  <SpringLogo className="w-4 h-4" />
                  <span>Spring Boot</span>
                </div>
                <div className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs text-xs font-bold text-slate-800">
                  <AwsLogo className="w-4 h-4" />
                  <span>AWS</span>
                </div>
                <div className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs text-xs font-bold text-slate-800">
                  <DockerLogo className="w-4 h-4" />
                  <span>Docker</span>
                </div>
                <div className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs text-xs font-bold text-slate-800">
                  <JenkinsLogo className="w-4 h-4" />
                </div>
                <div className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs text-xs font-bold text-slate-800">
                  <TerraformLogo className="w-4 h-4" />
                </div>
                <div className="h-4 w-px bg-slate-300 mx-1"></div>
                <div className="flex items-center space-x-1.5">
                  <ModerLogo />
                  <AccentureLogo />
                  <TCSLogo />
                </div>
              </div>
            </div>

            {/* Contact Chips */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs font-semibold">
                <MapPin className="w-4 h-4 text-cyan-600" />
                <span>{PERSONAL_INFO.location}</span>
              </div>

              <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs font-semibold">
                <Phone className="w-4 h-4 text-emerald-600" />
                <a href={`tel:${PERSONAL_INFO.phoneRaw}`} className="hover:text-emerald-700 transition-colors">
                  {PERSONAL_INFO.phone}
                </a>
              </div>

              <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs font-semibold">
                <Mail className="w-4 h-4 text-indigo-600" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-indigo-700 transition-colors">
                  {PERSONAL_INFO.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="ml-1 p-1 rounded hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onOpenAiChat}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 shadow-lg shadow-indigo-200 transition-all transform hover:-translate-y-0.5 active:scale-95"
              >
                <Bot className="w-5 h-5 text-cyan-100" />
                <span>Ask AI Career Bot</span>
                <Sparkles className="w-4 h-4 text-cyan-100" />
              </button>

              <button
                onClick={onOpenPrintModal}
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-xs transition-all"
              >
                <FileText className="w-4 h-4 text-indigo-600" />
                <span>View Formal Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:text-indigo-600 hover:bg-slate-100 transition-all"
              >
                <span>Get In Touch</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Metrics & Highlights Cards (Light Mode) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3.5">
            {/* Stat 1 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-indigo-300 transition-all">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-slate-900">12+ Years</p>
                <p className="text-xs text-slate-600 mt-1 font-semibold">Enterprise Backend Experience</p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-cyan-300 transition-all">
              <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-2">
                <Cloud className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-slate-900">AWS Cloud</p>
                <p className="text-xs text-slate-600 mt-1 font-semibold">ECS, Lambda, VPC & Messaging</p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-emerald-300 transition-all">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-slate-900">RAG & MCP</p>
                <p className="text-xs text-slate-600 mt-1 font-semibold">AI Retrieval & Tool Automations</p>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-amber-300 transition-all">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-2">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-slate-900">25-30%</p>
                <p className="text-xs text-slate-600 mt-1 font-semibold">Copilot Velocity Boost</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
