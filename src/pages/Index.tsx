import { Button } from "@/components/ui/button";
import profileImage from "@/assets/profile.jpg";
import { Instagram, Coffee, Music } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage } from "@/hooks/useLanguage";

const Index = () => {
  const { language, isLoading, toggleLanguage, t } = useLanguage();

  if (isLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-foreground">Loading...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4 relative">
      <ThemeToggle />
      <LanguageToggle language={language} onToggle={toggleLanguage} />
      
      <div className="w-full max-w-md">
        {/* Profile Section */}
        <div className="text-center mb-8 animate-fade-in">
          {/* Profile Image */}
          <div className="relative inline-block mb-6">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/20 shadow-[var(--shadow-glow)] mx-auto">
              <img
                src={profileImage}
                alt="Rass Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Name */}
          <h1 className="text-5xl font-bold mb-4 text-foreground drop-shadow-lg">
            Rass
          </h1>

          {/* Description */}
          <p className="text-lg text-muted-foreground font-light leading-relaxed px-4">
            {t.description}
          </p>
        </div>

        {/* Links Section */}
        <div className="space-y-4 mb-8">
          {/* Saweria Button */}
          <a
            href="https://saweria.co/Rass58"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button
              variant="link-button"
              className="w-full h-14 text-lg font-medium"
            >
              <Coffee className="mr-3 h-5 w-5" />
              {t.support}
            </Button>
          </a>

          {/* Instagram Button */}
          <a
            href="https://www.instagram.com/rassn58_?igsh=MWwyaGZ2bmZ1dzk2bw%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button
              variant="link-button"
              className="w-full h-14 text-lg font-medium"
            >
              <Instagram className="mr-3 h-5 w-5" />
              {t.profile}
            </Button>
          </a>

          {/* TikTok Button */}
          <a
            href="https://www.tiktok.com/@trass_nansarunai58?_r=1&_t=ZS-91APoMnOhS3"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button
              variant="link-button"
              className="w-full h-14 text-lg font-medium"
            >
              <Music className="mr-3 h-5 w-5" />
              {t.tiktok}
            </Button>
          </a>
        </div>

        {/* Footer */}
        <footer className="text-center">
          <p className="text-muted-foreground text-sm font-light">
            {t.footer}
          </p>
        </footer>
      </div>
    </main>
  );
};

export default Index;
