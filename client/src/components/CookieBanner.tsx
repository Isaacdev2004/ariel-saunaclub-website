import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-card-border p-4 sm:p-6"
      data-testid="banner-cookie"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-foreground text-center sm:text-left" data-testid="text-cookie-message">
          Diese Website benutzt Cookies. Wenn du die Website weiter nutzt, gehen wir von deinem Einverständnis aus.{" "}
          <Link href="/impressum">
            <span className="text-primary hover:underline cursor-pointer" data-testid="link-cookie-impressum">
              Impressum
            </span>
          </Link>{" "}
          |{" "}
          <Link href="/datenschutz">
            <span className="text-primary hover:underline cursor-pointer" data-testid="link-cookie-datenschutz">
              Datenschutz
            </span>
          </Link>
        </p>
        <Button onClick={handleAccept} variant="default" className="shrink-0" data-testid="button-cookie-accept">
          OK
        </Button>
      </div>
    </div>
  );
}
