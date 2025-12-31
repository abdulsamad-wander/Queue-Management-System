import React, { useState } from "react";
import { Calendar, MapPin, HelpCircle, Clock, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

export function Navigation({ language, largeText }) {
  const [showDropdown, setShowDropdown] = useState(false);

  const content = {
    en: {
      title: "Smart-Q NADRA",
      subtitle: "National Database & Registration Authority",
      question: "What would you like to do today?",
      bookToken: "Book a New Token",
      viewQueue: "View Live Queue",
      checkETA: "Check My ETA",
      branchLocator: "Branch Locator",
      help: "Help / FAQs"
    },
    ur: {
      title: "سمارٹ کیو نادرا",
      subtitle: "نیشنل ڈیٹا بیس اینڈ رجسٹریشن اتھارٹی",
      question: "آج آپ کیا کرنا چاہیں گے؟",
      bookToken: "نیا ٹوکن بک کریں",
      viewQueue: "لائیو قطار دیکھیں",
      checkETA: "میرا ای ٹی اے چیک کریں",
      branchLocator: "برانچ تلاش کریں",
      help: "مدد / سوالات"
    },
    ru: {
      title: "Smart-Q NADRA",
      subtitle: "National Database & Registration Authority",
      question: "Aaj aap kya karna chahenge?",
      bookToken: "Naya Token Book Karein",
      viewQueue: "Live Queue Dekhein",
      checkETA: "Mera ETA Check Karein",
      branchLocator: "Branch Locator",
      help: "Madad / FAQs"
    }
  };

  const t = content[language];
  const isRTL = language === "ur";

  return (
    <nav className="bg-white border-b border-[#01411C]/10 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className={`flex items-center ${isRTL ? "flex-row-reverse" : ""} justify-between`}>
          {/* Logo and Title */}
          <Link to={"/"}><div className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className="w-16 h-16 bg-gradient-to-br from-[#01411C] to-[#01411C]/80 rounded-lg flex items-center justify-center">
              <span className="text-2xl text-[#D4AF37]">SQ</span>
            </div>
            <div className={isRTL ? "text-right" : ""}>
              <h1 className={`text-[#01411C] ${largeText ? "text-3xl" : "text-2xl"}`}>{t.title}</h1>
              <p className={`text-[#01411C]/70 ${largeText ? "text-base" : "text-sm"}`}>{t.subtitle}</p>
            </div>
          </div> </Link>

          {/* Purpose Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className={`flex items-center gap-2 px-6 py-3 bg-[#01411C] text-white rounded-lg hover:bg-[#01411C]/90 transition-colors ${largeText ? "text-lg" : ""}`}
            >
              <span>{t.question}</span>
              <ChevronDown className={`w-5 h-5 transition-transform ${showDropdown ? "rotate-180" : ""}`} />
            </button>

            {showDropdown && (
              <div className={`absolute ${isRTL ? "left-0" : "right-0"} mt-2 w-72 bg-white text-blue-500 rounded-lg shadow-xl border border-[#01411C]/10 overflow-hidden`}>
                <button className={`w-full px-4 py-3 ${isRTL ? "text-right" : "text-left"} hover:bg-[#D4AF37]/10 transition-colors flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <Calendar className="w-5 h-5 text-[#01411C]" />
                  <Link to={"/book-live-tickets"}><span className={largeText ? "text-lg" : ""}>{t.bookToken}</span> </Link>
                </button>
                <button className={`w-full px-4 py-3 ${isRTL ? "text-right" : "text-left"} hover:bg-[#D4AF37]/10 transition-colors flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <Clock className="w-5 h-5 text-[#01411C]" />
                  <span className={largeText ? "text-lg" : ""}><Link to={"/view-live-tickets"}>{t.viewQueue}</Link></span> 
                </button>
                <button className={`w-full px-4 py-3 ${isRTL ? "text-right" : "text-left"} hover:bg-[#D4AF37]/10 transition-colors flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <Clock className="w-5 h-5 text-[#01411C]" />
                  <span className={largeText ? "text-lg" : ""}>{t.checkETA}</span>
                </button>
                <button className={`w-full px-4 py-3 ${isRTL ? "text-right" : "text-left"} hover:bg-[#D4AF37]/10 transition-colors flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <MapPin className="w-5 h-5 text-[#01411C]" />
                  <span className={largeText ? "text-lg" : ""}>{t.branchLocator}</span>
                </button>
                <button className={`w-full px-4 py-3 ${isRTL ? "text-right" : "text-left"} hover:bg-[#D4AF37]/10 transition-colors flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""} border-t border-[#01411C]/10`}>
                  <HelpCircle className="w-5 h-5 text-[#01411C]" />
                  <span className={largeText ? "text-lg" : ""}>{t.help}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
