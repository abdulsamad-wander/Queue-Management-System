import { Brain, Wifi, Globe2 } from "lucide-react";

export function Features({ language, largeText }) {
  const content = {
    en: {
      heading: "Core Features & Capabilities",
      subtitle: "The Heart of the System",
      etaTitle: "Intelligent ETA Engine",
      etaDesc:
        "Our system calculates your exact arrival time using real-time data:",
      etaFormula:
        "ETA = Current Time + (Tokens Ahead × Avg. Handling Time ÷ Active Counters)",
      liveTitle: "Live Status Board",
      liveDesc:
        "Real-time updates powered by WebSocket technology showing current service numbers and queue status.",
      bilingualTitle: "Bilingual Flexibility",
      bilingualDesc:
        "Full support for English and Urdu with automatic RTL (Right-to-Left) layout switching for seamless user experience.",
      nowServing: "Now Serving",
      upNext: "Up Next",
      tokens: "Tokens in Queue",
    },

    ur: {
      heading: "بنیادی خصوصیات اور صلاحیتیں",
      subtitle: "سسٹم کا دل",
      etaTitle: "ذہین ETA انجن",
      etaDesc:
        "ہمارا سسٹم ریئل ٹائم ڈیٹا استعمال کرتے ہوئے آپ کے آنے کا عین وقت حساب کرتا ہے:",
      etaFormula:
        "ETA = موجودہ وقت + (آگے ٹوکن × اوسط ہینڈلنگ ٹائم ÷ فعال کاؤنٹرز)",
      liveTitle: "لائیو اسٹیٹس بورڈ",
      liveDesc:
        "WebSocket ٹیکنالوجی سے چلنے والی ریئل ٹائم اپڈیٹس موجودہ سروس نمبرز اور قطار کی حیثیت دکھاتی ہیں۔",
      bilingualTitle: "دو لسانی لچک",
      bilingualDesc:
        "انگلش اور اردو کی مکمل سپورٹ خودکار RTL (دائیں سے بائیں) لے آؤٹ سوئچنگ کے ساتھ۔",
      nowServing: "اب سرو کر رہے ہیں",
      upNext: "اگلا",
      tokens: "قطار میں ٹوکن",
    },

    ru: {
      heading: "Bunyadi Khususiyat aur Salahiyatein",
      subtitle: "System ka Dil",
      etaTitle: "Zehin ETA Engine",
      etaDesc:
        "Hamara system real-time data istemal karte hue aapke aane ka ain waqt hisaab karta hai:",
      etaFormula:
        "ETA = Current Time + (Tokens Ahead × Avg. Handling Time ÷ Active Counters)",
      liveTitle: "Live Status Board",
      liveDesc:
        "WebSocket technology se chalne wali real-time updates mojoodah service numbers aur queue ki haisiyat dikhati hain.",
      bilingualTitle: "Do Lisani Lachak",
      bilingualDesc:
        "English aur Urdu ki mukammal support khudkar RTL layout switching ke sath.",
      nowServing: "Ab Serve Kar Rahe Hain",
      upNext: "Agla",
      tokens: "Queue Mein Tokens",
    },
  };

  const t = content[language];
  const isRTL = language === "ur";

  return (
    <section className="py-20 bg-[#01411C] text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div
          className={`text-center mb-16 ${
            isRTL ? "direction-rtl" : ""
          }`}
        >
          <h2 className={`${largeText ? "text-5xl" : "text-4xl"} mb-4`}>
            {t.heading}
          </h2>
          <p
            className={`text-[#D4AF37] ${
              largeText ? "text-2xl" : "text-xl"
            }`}
          >
            {t.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* ETA Engine */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <div className="w-16 h-16 bg-[#D4AF37] rounded-xl flex items-center justify-center mb-6">
              <Brain className="w-8 h-8 text-[#01411C]" />
            </div>
            <h3
              className={`${largeText ? "text-2xl" : "text-xl"} mb-4 ${
                isRTL ? "text-right" : ""
              }`}
            >
              {t.etaTitle}
            </h3>
            <p
              className={`text-white/80 mb-6 ${
                isRTL ? "text-right" : ""
              } ${largeText ? "text-lg" : ""}`}
            >
              {t.etaDesc}
            </p>
            <div className="bg-black/30 rounded-lg p-4 border border-[#D4AF37]/30">
              <code
                className={`text-[#D4AF37] ${
                  largeText ? "text-base" : "text-sm"
                } break-words ${isRTL ? "text-right" : ""}`}
              >
                {t.etaFormula}
              </code>
            </div>
          </div>

          {/* Live Status */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <div className="w-16 h-16 bg-[#D4AF37] rounded-xl flex items-center justify-center mb-6">
              <Wifi className="w-8 h-8 text-[#01411C]" />
            </div>
            <h3
              className={`${largeText ? "text-2xl" : "text-xl"} mb-4 ${
                isRTL ? "text-right" : ""
              }`}
            >
              {t.liveTitle}
            </h3>
            <p
              className={`text-white/80 ${
                isRTL ? "text-right" : ""
              } ${largeText ? "text-lg" : ""}`}
            >
              {t.liveDesc}
            </p>
          </div>

          {/* Bilingual */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <div className="w-16 h-16 bg-[#D4AF37] rounded-xl flex items-center justify-center mb-6">
              <Globe2 className="w-8 h-8 text-[#01411C]" />
            </div>
            <h3
              className={`${largeText ? "text-2xl" : "text-xl"} mb-4 ${
                isRTL ? "text-right" : ""
              }`}
            >
              {t.bilingualTitle}
            </h3>
            <p
              className={`text-white/80 ${
                isRTL ? "text-right" : ""
              } ${largeText ? "text-lg" : ""}`}
            >
              {t.bilingualDesc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
