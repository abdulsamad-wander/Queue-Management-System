import React from "react";
import { Globe, User, Shield } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export function TopBar({ language, onLanguageChange, highContrast, largeText }) {
  const content = {
    en: {
      track: "Track My Token",
      login: "Citizen Login",
      admin: "Admin Portal"
    },
    ur: {
      track: "ٹوکن ٹریک کریں",
      login: "شہری لاگ ان",
      admin: "ایڈمن پورٹل"
    },
    ru: {
      track: "Token Track Karein",
      login: "Citizen Login",
      admin: "Admin Portal"
    }
  };

  const t = content[language];

  return (
    <div className={`bg-[#01411C] text-white border-b-4 border-[#D4AF37] ${highContrast ? 'contrast-125' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Language Toggle */}
          <div className="flex items-center gap-2">
            <Link to={"/"}><Globe className="w-4 h-4" /> </Link>
            <div className="flex gap-1">
              <button
                onClick={() => onLanguageChange("en")}
                className={`px-3 py-1 rounded transition-colors ${
                  language === "en" 
                    ? "bg-[#D4AF37] text-[#01411C]" 
                    : "hover:bg-[#01411C]/80"
                }`}
              >
                English
              </button>
              <span className="text-white/50">|</span>
              <button
                onClick={() => onLanguageChange("ur")}
                className={`px-3 py-1 rounded transition-colors ${
                  language === "ur" 
                    ? "bg-[#D4AF37] text-[#01411C]" 
                    : "hover:bg-[#01411C]/80"
                }`}
              >
                اردو
              </button>
              <span className="text-white/50">|</span>
              <button
                onClick={() => onLanguageChange("ru")}
                className={`px-3 py-1 rounded transition-colors ${
                  language === "ru" 
                    ? "bg-[#D4AF37] text-[#01411C]" 
                    : "hover:bg-[#01411C]/80"
                }`}
              >
                Roman Urdu
              </button>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-1.5 bg-white/10 hover:bg-white/20 rounded transition-colors border border-white/20">
              <User className="w-4 h-4" />
              <NavLink to={"/view-live-tickets"}><span className={largeText ? 'text-lg' : ''}>{t.track}</span> </NavLink>
            </button>
            <button className="flex items-center gap-2 px-4 py-1.5 bg-white/10 hover:bg-white/20 rounded transition-colors border border-white/20">
              <User className="w-4 h-4" />
              <NavLink to={"/login"}><span className={largeText ? 'text-lg' : ''}>{t.login}</span> </NavLink>
            </button>
            <button className="flex items-center gap-2 px-4 py-1.5 bg-[#D4AF37] text-[#01411C] hover:bg-[#D4AF37]/90 rounded transition-colors">
              <Shield className="w-4 h-4" />
              <Link to={"/dashboard"}><span className={largeText ? 'text-lg' : ''}>{t.admin}</span> </Link>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
