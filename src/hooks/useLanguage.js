import { useEffect, useState } from "react";
import { translations } from "../data/translations";

export function useLanguage() {
  const [language, setLanguage] = useState("te");

  useEffect(() => {
    document.documentElement.lang = language === "te" ? "te" : "en";
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((current) => (current === "te" ? "en" : "te"));
  };

  return {
    language,
    setLanguage,
    toggleLanguage,
    t: translations[language],
  };
}
