import React, { useState } from "react";
import { Calendar, Eye, Bell, Check } from "lucide-react";

export function StepGuide({ language, largeText }) {
  const content = {
    en: {
      heading: "How to Use Smart-Q in 4 Simple Steps",
      step1Title: "Digital Booking",
      step1Desc: "Choose your branch and service; enter your phone number to receive a secure token.",
      step2Title: "Real-Time Tracking",
      step2Desc: "View your live position in the queue and your unique QR code on your mobile device.",
      step3Title: "Smart Notifications",
      step3Desc: "Receive SMS alerts 30, 15, and 5 minutes before your turn so you only arrive when needed.",
      step4Title: "Swift Service",
      step4Desc: "Scan your QR code at the counter. No lines, no shouting, just service."
    },
    ur: {
      heading: "4 آسان مراحل میں سمارٹ کیو استعمال کریں",
      step1Title: "ڈیجیٹل بکنگ",
      step1Desc: "اپنی برانچ اور سروس منتخب کریں؛ محفوظ ٹوکن حاصل کرنے کے لیے اپنا فون نمبر درج کریں۔",
      step2Title: "ریئل ٹائم ٹریکنگ",
      step2Desc: "اپنے موبائل ڈیوائس پر اپنی لائیو پوزیشن اور منفرد QR کوڈ دیکھیں۔",
      step3Title: "سمارٹ نوٹیفکیشنز",
      step3Desc: "اپنی باری سے 30، 15، اور 5 منٹ پہلے SMS الرٹس حاصل کریں تاکہ آپ صرف ضرورت کے وقت پہنچیں۔",
      step4Title: "تیز سروس",
      step4Desc: "کاؤنٹر پر اپنا QR کوڈ اسکین کریں۔ کوئی لائن نہیں، کوئی شور نہیں، صرف سروس۔"
    },
    ru: {
      heading: "4 Aasan Marhale Mein Smart-Q Istemaal Karein",
      step1Title: "Digital Booking",
      step1Desc: "Apni branch aur service muntakhib karein; mehfooz token hasil karne ke liye apna phone number darj karein.",
      step2Title: "Real-Time Tracking",
      step2Desc: "Apne mobile device par apni live position aur munfarid QR code dekhein.",
      step3Title: "Smart Notifications",
      step3Desc: "Apni baari se 30, 15, aur 5 minute pehle SMS alerts hasil karein taake aap sirf zaroorat ke waqt pahunchein.",
      step4Title: "Tez Service",
      step4Desc: "Counter par apna QR code scan karein. Koi line nahi, koi shor nahi, sirf service."
    }
  };

  const t = content[language];
  const isRTL = language === "ur";

  const steps = [
    { icon: Calendar, title: t.step1Title, desc: t.step1Desc, number: "01" },
    { icon: Eye, title: t.step2Title, desc: t.step2Desc, number: "02" },
    { icon: Bell, title: t.step3Title, desc: t.step3Desc, number: "03" },
    { icon: Check, title: t.step4Title, desc: t.step4Desc, number: "04" },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-[#01411C]/5">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className={`text-[#01411C] ${largeText ? 'text-5xl' : 'text-4xl'} mb-16 text-center`}>
          {t.heading}
        </h2>

        <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-8 ${isRTL ? 'direction-rtl' : ''}`}>
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Glassmorphism Card */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-[#01411C]/10 hover:shadow-xl transition-all hover:-translate-y-2 h-full">
                {/* Step Number */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#D4AF37]/80 rounded-full flex items-center justify-center shadow-lg">
                  <span className={`text-[#01411C] ${largeText ? 'text-2xl' : 'text-xl'}`}>{step.number}</span>
                </div>

                {/* Icon */}
                <div className="w-16 h-16 bg-[#01411C] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <step.icon className="w-8 h-8 text-[#D4AF37]" />
                </div>

                {/* Content */}
                <h3 className={`text-[#01411C] ${largeText ? 'text-2xl' : 'text-xl'} mb-3 ${isRTL ? 'text-right' : ''}`}>
                  {step.title}
                </h3>
                <p className={`text-[#01411C]/70 ${largeText ? 'text-lg' : ''} ${isRTL ? 'text-right' : ''}`}>
                  {step.desc}
                </p>
              </div>

              {/* Connector Line (hidden on last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[#D4AF37]/30" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
