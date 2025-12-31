import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { TopBar } from "./TopBar";
import Footer from "./Footer";
import { Navigation } from "./Navigation";


const Layout = () => {
  const [language, setLanguage] = useState("en");
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const languages = ["en", "ur", "ru"];

  return (
    <div
      className={`min-h-screen ${
        highContrast ? "contrast-125 brightness-110" : ""
      }`}
    >

      {/* Navigation */}
      <Navigation language={language} largeText={largeText} />

      {/* Main Content */}
      <Outlet />
      
      {/* Footer */}
      <Footer language={language} />
    </div>
  );
};

export default Layout;
