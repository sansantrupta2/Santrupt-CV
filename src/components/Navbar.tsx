import React from "react";
import { Bot, FileText, Mail, Sparkles, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenAiChat: () => void;
  onOpenPrintModal: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAiChat,
  onOpenPrintModal,
  activeSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { id: "overview", label: "Overview" },
    { id: "achievements", label: "Key Achievements" },
    { id: "skills", label: "Core Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 text-slate-800 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand logo & Title */}
        <div className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer min-w-0 shrink" onClick={() => scrollToSection("overview")}>
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-500 flex items-center justify-center font-black text-sm sm:text-base text-white shadow-md shadow-indigo-200 shrink-0">
            SD
          </div>
          <div className="min-w-0 overflow-hidden">
            <h1 className="font-bold text-slate-900 text-xs sm:text-sm md:text-base leading-tight tracking-tight truncate">
              Santrupta Prasad Dash
            </h1>
            <p className="text-[10px] sm:text-xs text-indigo-600 font-semibold truncate">
              Senior Java & AWS Backend Engineer
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center space-x-1 shrink-0">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Action CTA buttons */}
        <div className="hidden sm:flex items-center space-x-2 shrink-0">
          {/* AI Chat Button */}
          <button
            onClick={onOpenAiChat}
            className="relative inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 shadow-md shadow-indigo-200 transition-all transform active:scale-95"
            title="Ask AI questions about Santrupta's experience"
          >
            <Bot className="w-4 h-4 text-cyan-100" />
            <span className="hidden md:inline">AI Resume Assistant</span>
            <span className="md:hidden">AI Bot</span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-200"></span>
            </span>
          </button>

          {/* Download PDF / Print Resume */}
          <button
            onClick={onOpenPrintModal}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300/80 transition-all"
            title="View & Print Formal Resume"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-600" />
            <span className="hidden lg:inline">View Resume</span>
            <span className="lg:hidden">Resume</span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex xl:hidden items-center space-x-2 shrink-0">
          <button
            onClick={onOpenAiChat}
            className="p-1.5 rounded-lg bg-indigo-600 text-white sm:hidden"
            title="AI Chat"
          >
            <Bot className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile / Responsive Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-4 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`block w-full text-left px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                activeSection === link.id
                  ? "bg-indigo-50 text-indigo-700 font-bold"
                  : "text-slate-700 hover:text-indigo-600 hover:bg-slate-50"
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-200 flex flex-col space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAiChat();
              }}
              className="w-full flex items-center justify-center space-x-2 py-2 rounded-lg text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-cyan-600 shadow-sm"
            >
              <Bot className="w-4 h-4 text-cyan-200" />
              <span>Ask AI Career Assistant</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPrintModal();
              }}
              className="w-full flex items-center justify-center space-x-2 py-2 rounded-lg text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300"
            >
              <FileText className="w-4 h-4 text-indigo-600" />
              <span>View / Print PDF Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
