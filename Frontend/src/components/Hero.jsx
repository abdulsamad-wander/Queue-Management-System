import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallBack";
import { toast } from "sonner";

const Hero = ({ language, largeText }) => {
  const content = {
    en: {
      heading: "Your Identity, Your Time, Managed Smartly",
      subheading:
        "Skip the lines. Book your token online and arrive exactly when needed.",
      cta: "Get Started",
    },
    ur: {
      heading: "آپ کی پہچان، آپ کا وقت—بہتر انتظام",
      subheading:
        "لائنوں کو چھوڑیں۔ آن لائن ٹوکن بک کریں اور بالکل ضرورت کے وقت پہنچیں۔",
      cta: "شروع کریں",
    },
    ru: {
      heading: "Aapki Pehchan, Aapka Waqt—Behtar Intezam",
      subheading:
        "Lines ko chhordein. Online token book karein aur bilkul zaroorat ke waqt pahunchein.",
      cta: "Shuru Karein",
    },
  };

  const t = content[language];
  const isRTL = language === "ur";

  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1581540969368-65299b6153b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="Modern NADRA Branch"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#01411C]/95 via-[#01411C]/85 to-[#01411C]/70" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              repeating-linear-gradient(0deg, #D4AF37 0px, transparent 1px, transparent 40px),
              repeating-linear-gradient(90deg, #D4AF37 0px, transparent 1px, transparent 40px)
            `,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full">
        <div
          className={`grid md:grid-cols-2 gap-12 items-center ${
            isRTL ? "md:grid-flow-dense" : ""
          }`}
        >
          {/* Text */}
          <div className={isRTL ? "text-right md:col-start-2" : ""}>
            <h1
              className={`text-white ${
                largeText ? "text-6xl" : "text-5xl"
              } mb-4 leading-tight`}
            >
              {t.heading}
            </h1>

            <p
              className={`text-white/90 ${
                largeText ? "text-2xl" : "text-xl"
              } mb-8`}
            >
              {t.subheading}
            </p>

            <button
              className={`flex items-center gap-2 ${
                isRTL ? "flex-row-reverse" : ""
              } px-8 py-4 bg-[#D4AF37] text-[#01411C] rounded-lg hover:bg-[#D4AF37]/90 transition-all hover:scale-105 shadow-lg ${
                largeText ? "text-xl" : "text-lg"
              }`}
            >
              <span>{t.cta}</span>
              <ArrowRight
                className={`w-5 h-5 ${isRTL ? "rotate-180" : ""}`}
              />
            </button>
          </div>

          {/* Quick Start */}
          <QuickStartCard language={language} largeText={largeText} />
        </div>
      </div>
    </section>
  );
};

const QuickStartCard = ({ language, largeText }) => {
  const content = {
    en: {
      title: "Quick Start",
      city: "Select City",
      service: "Select Service",
      waitTime: "Current Wait Time",
      minutes: "minutes",
      book: "Book Token Now",
      success: "🎉 Your token has been booked successfully for",
    },
    ur: {
      title: "فوری آغاز",
      city: "شہر منتخب کریں",
      service: "سروس منتخب کریں",
      waitTime: "موجودہ انتظار کا وقت",
      minutes: "منٹ",
      book: "ابھی ٹوکن بک کریں",
      success: "🎉 آپ کا ٹوکن کامیابی کے ساتھ بک ہو گیا ہے، تاریخ:",
    },
    ru: {
      title: "Quick Start",
      city: "Shehar Muntakhib Karein",
      service: "Service Muntakhib Karein",
      waitTime: "Current Wait Time",
      minutes: "minutes",
      book: "Token Book Karein",
      success: "🎉 Aapka token successfully booked ho gaya hai, date:",
    },
  };

  const t = content[language];
  const isRTL = language === "ur";

  const [city, setCity] = useState("Islamabad");
  const [service, setService] = useState("CNIC Renewal");

  const handleBookToken = () => {
    const date = new Date().toLocaleString();
    toast.success(`${t.success} ${date}`, {
      duration: 5000, // 5 seconds
      position: "top-right",
    });
  };

  return (
    <div
      className={`bg-white/90 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 ${
        isRTL ? "md:col-start-1 md:row-start-1" : ""
      }`}
    >
      <h3
        className={`text-[#01411C] ${
          largeText ? "text-3xl" : "text-2xl"
        } mb-6 ${isRTL ? "text-right" : ""}`}
      >
        {t.title}
      </h3>

      <div className="space-y-4">
        <div>
          <label
            className={`block text-[#01411C]/70 mb-2 ${
              isRTL ? "text-right" : ""
            } ${largeText ? "text-lg" : ""}`}
          >
            {t.city}
          </label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={`w-full px-4 py-3 bg-white border text-gray-800 border-[#01411C]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] ${
              isRTL ? "text-right" : ""
            }`}
          >
            <option>Islamabad</option>
            <option>Karachi</option>
            <option>Lahore</option>
            <option>Rawalpindi</option>
          </select>
        </div>

        <div>
          <label
            className={`block text-[#01411C]/70 mb-2 ${
              isRTL ? "text-right" : ""
            } ${largeText ? "text-lg" : ""}`}
          >
            {t.service}
          </label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={`w-full px-4 py-3 bg-white border text-gray-800 border-[#01411C]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] ${
              isRTL ? "text-right" : ""
            }`}
          >
            <option>CNIC Renewal</option>
            <option>New CNIC</option>
            <option>Family Registration</option>
            <option>B-Form</option>
          </select>
        </div>

        <div className="bg-[#D4AF37]/10 rounded-lg p-4 border border-[#D4AF37]/30">
          <p
            className={`text-[#01411C]/70 ${largeText ? "text-lg" : "text-sm"} ${
              isRTL ? "text-right" : ""
            }`}
          >
            {t.waitTime}
          </p>
          <p
            className={`text-[#01411C] ${largeText ? "text-4xl" : "text-3xl"} ${
              isRTL ? "text-right" : ""
            }`}
          >
            <span>45</span>{" "}
            <span className={largeText ? "text-2xl" : "text-xl"}>{t.minutes}</span>
          </p>
        </div>

        <button
          onClick={handleBookToken}
          className={`w-full py-3 bg-[#01411C] text-white rounded-lg hover:bg-[#01411C]/90 transition-colors ${
            largeText ? "text-lg" : ""
          }`}
        >
          {t.book}
        </button>
      </div>
    </div>
  );
};



export default Hero;
