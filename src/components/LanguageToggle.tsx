import { Languages } from "lucide-react";
import { Language } from "@/hooks/useLanguage";

interface LanguageToggleProps {
  language: Language;
  onToggle: () => void;
}

export const LanguageToggle = ({ language, onToggle }: LanguageToggleProps) => {
  return (
    <button
      onClick={onToggle}
      className="fixed top-6 left-6 px-4 py-3 rounded-full bg-primary/10 hover:bg-primary/20 backdrop-blur-sm border border-primary/20 transition-all duration-300 hover:scale-110 flex items-center gap-2"
      aria-label="Toggle language"
    >
      <Languages className="h-5 w-5 text-foreground" />
      <span className="text-sm font-medium text-foreground uppercase">
        {language}
      </span>
    </button>
  );
};
