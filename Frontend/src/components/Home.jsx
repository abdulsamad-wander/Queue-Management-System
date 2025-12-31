import React, { useState } from "react";
import Hero from "./Hero";
import { TopBar } from "../Layouts/TopBar";
import { StepGuide } from "../Layouts/StepGuide";
import { Features } from "../Layouts/Features";
import { TechStack } from "../Layouts/TechStack";

const Home = () => {
  const [language, setLanguage] = useState("en");
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const languages = ["en", "ur", "ru"];
  return (
    <div className="min-h-screen">
      {/* <Navbar/> */}
      <TopBar
        language={language}
        onLanguageChange={(lang) => {
          if (languages.includes(lang)) setLanguage(lang); // only allow supported languages
        }}
        highContrast={highContrast}
        largeText={largeText}
      />
      <Hero language={language} largeText={largeText} />
      <StepGuide language={language} largeText={largeText} />
      <Features language={language} largeText={largeText} />
      <TechStack language={language} largeText={largeText} />
    </div>
  );
};

export default Home;
