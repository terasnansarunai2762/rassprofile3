import { useState, useEffect } from "react";

export type Language = "id" | "en";

interface Translations {
  id: {
    description: string;
    support: string;
    profile: string;
    tiktok: string;
    footer: string;
  };
  en: {
    description: string;
    support: string;
    profile: string;
    tiktok: string;
    footer: string;
  };
}

export const translations: Translations = {
  id: {
    description: "Orang Paling Gabut",
    support: "Dukung Saya",
    profile: "Profil Saya",
    tiktok: "TikTok Saya",
    footer: "Made by Rass ✨",
  },
  en: {
    description: "The Most Idle Person",
    support: "Support Me",
    profile: "My Profile",
    tiktok: "My TikTok",
    footer: "Made by Rass ✨",
  },
};

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>("id");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const detectLanguage = async () => {
      try {
        // Check if user has manually set a language preference
        const savedLanguage = localStorage.getItem("language") as Language | null;
        if (savedLanguage) {
          setLanguage(savedLanguage);
          setIsLoading(false);
          return;
        }

        // Try to detect location using a free geolocation API
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();
        
        // If country code is Indonesia, use Indonesian, otherwise English
        if (data.country_code === "ID") {
          setLanguage("id");
        } else {
          setLanguage("en");
        }
      } catch (error) {
        // Fallback to browser language
        const browserLang = navigator.language.toLowerCase();
        if (browserLang.startsWith("id")) {
          setLanguage("id");
        } else {
          setLanguage("en");
        }
      } finally {
        setIsLoading(false);
      }
    };

    detectLanguage();
  }, []);

  const toggleLanguage = () => {
    const newLanguage: Language = language === "id" ? "en" : "id";
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
  };

  return {
    language,
    isLoading,
    toggleLanguage,
    t: translations[language],
  };
};
