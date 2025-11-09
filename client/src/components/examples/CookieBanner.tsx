import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function CookieBannerExample() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return <div className="p-8 text-center text-muted-foreground">Cookie banner accepted</div>;

  return (
    <div
      className="bg-card border-t border-card-border p-4 sm:p-6"
      data-testid="banner-cookie"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-foreground text-center sm:text-left" data-testid="text-cookie-message">
          Diese Website benutzt Cookies. Wenn du die Website weiter nutzt, gehen wir von deinem Einverständnis aus.
        </p>
        <Button onClick={() => setIsVisible(false)} variant="default" className="shrink-0" data-testid="button-cookie-accept">
          OK
        </Button>
      </div>
    </div>
  );
}
