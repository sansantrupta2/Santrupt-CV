import React from "react";

// Official / Recognition Badges & Logos for Companies & Educational Institutions

export const ModerLogo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`inline-flex items-center justify-center font-black font-sans rounded bg-sky-700 text-white text-[11px] tracking-wider px-2 py-0.5 shadow-2xs whitespace-nowrap shrink-0 ${className}`}>
    MODER
  </div>
);

export const AccentureLogo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`inline-flex items-center justify-center font-black font-sans rounded bg-slate-900 text-white text-[11px] px-2 py-0.5 tracking-tight shadow-2xs whitespace-nowrap shrink-0 border border-slate-800 ${className}`}>
    <span className="lowercase font-extrabold text-white leading-none">accenture</span>
    <span className="text-purple-400 font-black text-xs ml-0.5 leading-none">&gt;</span>
  </div>
);

export const TCSLogo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`inline-flex items-center justify-center font-black font-sans rounded bg-blue-950 text-cyan-300 text-[11px] px-2 py-0.5 tracking-wider shadow-2xs whitespace-nowrap shrink-0 border border-blue-900 ${className}`}>
    TCS
  </div>
);

export const VSSUTLogo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`inline-flex items-center justify-center font-bold font-serif rounded bg-amber-800 text-amber-100 text-[11px] px-2 py-0.5 border border-amber-700 shadow-2xs whitespace-nowrap shrink-0 ${className}`}>
    VSSUT
  </div>
);

export const RavenshawLogo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`inline-flex items-center justify-center font-semibold font-serif rounded bg-emerald-900 text-emerald-100 text-[11px] px-2 py-0.5 border border-emerald-800 shadow-2xs whitespace-nowrap shrink-0 ${className}`}>
    RAVENSHAW
  </div>
);

// Tech Stack SVGs (Java, Spring Boot, AWS, Docker, Jenkins, Terraform, etc.)

export const JavaLogo: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-label="Java">
    <path d="M12 2c0 3-2 4-2 7 0 2.5 1.5 3.5 1.5 5.5 0 2-2 3-2 3.5s2 1 4 1c2.5 0 4.5-1.5 4.5-3.5 0-3-3-4-3-6.5C15 6 17 5 17 2" className="text-red-600 fill-red-500/20" />
    <path d="M5 19c3.5 1.5 10.5 1.5 14 0" className="text-blue-600" />
    <path d="M7 22c2.5 1 7.5 1 10 0" className="text-blue-500" />
  </svg>
);

export const SpringLogo: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-label="Spring Boot">
    <path className="text-emerald-500" d="M11.88 2C6.42 2 2 6.42 2 11.88c0 4.36 2.82 8.06 6.72 9.35l2.25-3.9-3.26-.01c-.41 0-.75-.34-.75-.75 0-.41.34-.75.75-.75l4.31.01 2.37-4.11-6.14-.01c-.41 0-.75-.34-.75-.75 0-.41.34-.75.75-.75l7.19.01 2.53-4.39H5.16c-.41 0-.75-.34-.75-.75 0-.41.34-.75.75-.75h16.71c.05.57.08 1.15.08 1.74 0 5.46-4.42 9.88-9.87 9.88z" />
  </svg>
);

export const AwsLogo: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-label="AWS">
    <path className="text-amber-500" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

export const AwsEcsLogo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold whitespace-nowrap ${className}`}>
    <span>AWS</span>
    <span className="text-amber-950 font-extrabold">ECS</span>
  </div>
);

export const AwsLambdaLogo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-orange-50 border border-orange-200 text-orange-800 text-[10px] font-bold whitespace-nowrap ${className}`}>
    <span className="font-serif italic font-extrabold text-orange-600">λ</span>
    <span>Lambda</span>
  </div>
);

export const AwsSqsSnsLogo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-purple-50 border border-purple-200 text-purple-800 text-[10px] font-bold whitespace-nowrap ${className}`}>
    <span>SQS/SNS</span>
  </div>
);

export const AwsVpcLogo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-800 text-[10px] font-bold whitespace-nowrap ${className}`}>
    <span>VPC / Subnets</span>
  </div>
);

export const DockerLogo: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-label="Docker">
    <path className="text-sky-500" d="M13.983 11.078h2.119v-2.118h-2.119v2.118zm-2.825 0h2.118v-2.118h-2.118v2.118zm-2.824 0h2.118v-2.118H8.334v2.118zm-2.824 0h2.118v-2.118H5.51v2.118zm11.297-2.824h2.119V6.136h-2.119v2.118zm-2.825 0h2.118V6.136h-2.118v2.118zm-2.824 0h2.118V6.136h-2.118v2.118zm-2.824 0h2.118V6.136H8.334v2.118zm5.648-2.824h2.118V3.312h-2.118v2.118zM23.95 12.27c-.24-.16-.86-.54-2.11-.54-.62 0-1.28.11-1.9.31-.38-1.52-1.55-2.61-3.13-2.61h-.44v1.69h.44c1.04 0 1.83.71 2.05 1.68-.31-.05-.63-.08-.96-.08-2.31 0-4.13 1.25-4.8 2.37h-9.9c-.31-.58-.87-.97-1.53-.97H1.1v1.69h.57c.36 0 .66.29.66.65v.21c0 3.86 3.14 7.02 7.01 7.02 4.67 0 8.65-2.88 9.87-7.02 1.48.08 2.82-.48 3.51-1.12.38-.35.82-.9 1.23-1.3-.35.03-.7.03-1.01-.02z"/>
  </svg>
);

export const JenkinsLogo: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-label="Jenkins">
    <path className="text-red-600" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3a7 7 0 015.91 10.74l-1.92-1.92A4.5 4.5 0 0012 7.5V5zm-1 8h2v5h-2v-5zm0-4h2v2h-2V9z"/>
  </svg>
);

export const TerraformLogo: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-label="Terraform">
    <path className="text-purple-600" d="M1.5 2.25v6.52l5.65 3.26V5.51L1.5 2.25zM7.75 5.86v6.52l5.65 3.26V9.12L7.75 5.86zm6.25 3.61v6.52l5.65 3.26V12.73l-5.65-3.26zm0 7.13v6.52l5.65-3.26v-6.52l-5.65 3.26zM7.75 12.98v6.52l5.65-3.26v-6.52l-5.65 3.26z"/>
  </svg>
);

export const GithubLogo: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-label="GitHub">
    <path className="text-slate-800" fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export const AngularLogo: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-label="Angular">
    <path className="text-red-600" d="M12 2L2.5 5.38l1.45 12.58L12 22l8.05-4.04 1.45-12.58L12 2zM12 4.47l5.98 10.68h-2.14l-1.23-2.18H9.39l-1.23 2.18H6.02L12 4.47zm1.18 6.55l-1.18-2.09-1.18 2.09h2.36z"/>
  </svg>
);

export const PostgresLogo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-sky-50 border border-sky-200 text-sky-800 text-[10px] font-bold whitespace-nowrap ${className}`}>
    <span>PostgreSQL</span>
  </div>
);

