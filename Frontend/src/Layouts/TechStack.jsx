import React from "react";
import { Code2, Server, Database, Zap, Lock, Users } from "lucide-react";

export function TechStack({ language, largeText }) {
  const content = {
    en: {
      heading: "Built for Reliability & Speed",
      subtitle: "Technology Stack",
      frontend: "Modern UI",
      frontendDesc: "React/Next.js for smooth, responsive interface",
      backend: "Robust Backend",
      backendDesc: "Node.js for high-performance API handling",
      database: "Secure Data",
      databaseDesc: "PostgreSQL for reliable data storage",
      realtime: "Instant Updates",
      realtimeDesc: "WebSockets for real-time queue updates",
      security: "TLS Encryption",
      securityDesc: "End-to-end encryption for data protection",
      rbac: "Access Control",
      rbacDesc: "Role-Based Access Control for user management"
    },
    ur: {
      heading: "قابل اعتماد اور تیز رفتار کے لیے بنایا گیا",
      subtitle: "ٹیکنالوجی اسٹیک",
      frontend: "جدید UI",
      frontendDesc: "ہموار، ریسپانسیو انٹرفیس کے لیے React/Next.js",
      backend: "مضبوط بیک اینڈ",
      backendDesc: "ہائی پرفارمنس API ہینڈلنگ کے لیے Node.js",
      database: "محفوظ ڈیٹا",
      databaseDesc: "قابل اعتماد ڈیٹا سٹوریج کے لیے PostgreSQL",
      realtime: "فوری اپڈیٹس",
      realtimeDesc: "ریئل ٹائم قطار اپڈیٹس کے لیے WebSockets",
      security: "TLS خفیہ کاری",
      securityDesc: "ڈیٹا کی حفاظت کے لیے اینڈ ٹو اینڈ انکرپشن",
      rbac: "رسائی کنٹرول",
      rbacDesc: "صارف کی انتظامیہ کے لیے رول بیسڈ ایکسیس کنٹرول"
    },
    ru: {
      heading: "Qabil-e-Aitemaad aur Tez Raftaar ke liye Banaya Gaya",
      subtitle: "Technology Stack",
      frontend: "Jadeed UI",
      frontendDesc: "Hamwar, responsive interface ke liye React/Next.js",
      backend: "Mazboot Backend",
      backendDesc: "High-performance API handling ke liye Node.js",
      database: "Mehfooz Data",
      databaseDesc: "Qabil-e-aitemaad data storage ke liye PostgreSQL",
      realtime: "Fori Updates",
      realtimeDesc: "Real-time queue updates ke liye WebSockets",
      security: "TLS Encryption",
      securityDesc: "Data ki hifazat ke liye end-to-end encryption",
      rbac: "Rasai Control",
      rbacDesc: "User ki intezamiya ke liye Role-Based Access Control"
    }
  };

  const t = content[language];
  const isRTL = language === "ur";

  const techItems = [
    { icon: Code2, title: t.frontend, desc: t.frontendDesc, color: "from-blue-500 to-blue-600" },
    { icon: Server, title: t.backend, desc: t.backendDesc, color: "from-green-500 to-green-600" },
    { icon: Database, title: t.database, desc: t.databaseDesc, color: "from-purple-500 to-purple-600" },
    { icon: Zap, title: t.realtime, desc: t.realtimeDesc, color: "from-yellow-500 to-yellow-600" },
    { icon: Lock, title: t.security, desc: t.securityDesc, color: "from-red-500 to-red-600" },
    { icon: Users, title: t.rbac, desc: t.rbacDesc, color: "from-indigo-500 to-indigo-600" },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-[#01411C]/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className={`text-center mb-16 ${isRTL ? 'direction-rtl' : ''}`}>
          <h2 className={`text-[#01411C] ${largeText ? 'text-5xl' : 'text-4xl'} mb-4`}>
            {t.heading}
          </h2>
          <p className={`text-[#01411C]/70 ${largeText ? 'text-2xl' : 'text-xl'}`}>
            {t.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg border border-[#01411C]/10 hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-4`}>
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className={`text-[#01411C] ${largeText ? 'text-2xl' : 'text-xl'} mb-2 ${isRTL ? 'text-right' : ''}`}>
                {item.title}
              </h3>
              <p className={`text-[#01411C]/70 ${isRTL ? 'text-right' : ''} ${largeText ? 'text-lg' : ''}`}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Security Badge */}
        <div className="mt-16 bg-gradient-to-r from-[#01411C] to-[#01411C]/90 rounded-2xl p-8 text-white text-center">
          <Lock className="w-16 h-16 mx-auto mb-4 text-[#D4AF37]" />
          <h3 className={`${largeText ? 'text-3xl' : 'text-2xl'} mb-4`}>
            {language === "en" ? "Government-Grade Security" : language === "ur" ? "حکومتی درجے کی حفاظت" : "Hukumati Darje ki Hifazat"}
          </h3>
          <p className={`text-white/90 max-w-2xl mx-auto ${largeText ? 'text-xl' : 'text-lg'}`}>
            {language === "en" 
              ? "Your data is protected with enterprise-level encryption and follows strict government compliance standards."
              : language === "ur"
              ? "آپ کا ڈیٹا انٹرپرائز لیول انکرپشن کے ساتھ محفوظ ہے اور سخت حکومتی تعمیل کے معیارات پر عمل کرتا ہے۔"
              : "Aapka data enterprise-level encryption ke sath mehfooz hai aur sakht hukumati taamil ke mayarat par amal karta hai."
            }
          </p>
        </div>
      </div>
    </section>
  );
}
