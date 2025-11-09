import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function AgeVerificationModalExample() {
  const [isOpen, setIsOpen] = useState(true);

  const handleAccept = () => {
    console.log("Age verification accepted");
    setIsOpen(false);
  };

  const handleDecline = () => {
    console.log("Age verification declined");
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md [&>button]:hidden" data-testid="modal-age-verification">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif text-center" data-testid="text-modal-title">
            Altersverifikation
          </DialogTitle>
          <DialogDescription className="text-center pt-4" data-testid="text-modal-description">
            Die nachfolgenden Seiten beinhalten eindeutige erotische Inhalte und sind für Minderjährige nicht geeignet.
            <br />
            <br />
            Ich bin mindestens 18 Jahre alt und habe den Hinweis zur Kenntnis genommen.
          </DialogDescription>
        </DialogHeader>
        <div className="flex gap-4 mt-6">
          <Button
            variant="outline"
            className="flex-1"
            onClick={handleDecline}
            data-testid="button-decline"
          >
            Verlassen
          </Button>
          <Button
            variant="default"
            className="flex-1"
            onClick={handleAccept}
            data-testid="button-accept"
          >
            Eingang
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
