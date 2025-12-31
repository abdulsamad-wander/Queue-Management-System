import React from "react";

export default function Footer({ language }) {
  const isRTL = language === "ur";

  const content = {
    en: {
      company: "Smart-Q NADRA",
      tagline: "Modernizing citizen services across Pakistan",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      contact: "Contact Us",
      copyright: "© 2025 Smart-Q NADRA. All rights reserved."
    },
    ur: {
      company: "سمارٹ کیو نادرا",
      tagline: "پورے پاکستان میں شہری خدمات کو جدید بنانا",
      privacy: "رازداری کی پالیسی",
      terms: "سروس کی شرائط",
      contact: "ہم سے رابطہ کریں",
      copyright: "© 2025 سمارٹ کیو نادرا۔ تمام حقوق محفوظ ہیں۔"
    },
    ru: {
      company: "Smart-Q NADRA",
      tagline: "Poore Pakistan mein shehri khidmat ko jadeed banana",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      contact: "Contact Us",
      copyright: "© 2025 Smart-Q NADRA. All rights reserved."
    }
  };

  const t = content[language];

  return (
    <footer className={`bg-[#01411C] text-white py-6 ${isRTL ? 'text-right' : 'text-left'}`}>
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Branding */}
        <div>
          <h3 className="text-lg font-bold">{t.company}</h3>
          <p className="text-sm text-[#D4AF37]">{t.tagline}</p>
        </div>

        {/* Quick Links */}
        <div className={`flex gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <a href="#" className="hover:text-[#D4AF37] transition-colors">{t.privacy}</a>
          <a href="#" className="hover:text-[#D4AF37] transition-colors">{t.terms}</a>
          <a href="#" className="hover:text-[#D4AF37] transition-colors">{t.contact}</a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-white/70">{t.copyright}</p>
      </div>
    </footer>
  );
}
