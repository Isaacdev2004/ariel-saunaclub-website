import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-serif font-bold text-primary mb-4" data-testid="text-footer-title">
              Ariel Saunaclub Worms
            </h3>
            <p className="text-muted-foreground" data-testid="text-footer-description">
              Dein exklusiver Saunaclub in Worms. Erlebe sinnliche Momente, entspannte Stunden und stilvolle Atmosphäre.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="text-contact-title">Kontakt</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-muted-foreground" data-testid="text-address">
                    Ariel Saunaclub Worms<br />
                    AM Gallborn 5<br />
                    67547 Worms<br />
                    Deutschland
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a href="tel:+491234567890" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-phone">
                  +49 (0) 123 456 7890
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a href="mailto:info@fkkclubariel.de" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-email">
                  info@fkkclubariel.de
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="text-hours-title">Öffnungszeiten</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p data-testid="text-hours-daily">Täglich: 12:00-4:00 Uhr</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left" data-testid="text-copyright">
              © 2024 Ariel Saunaclub Worms. Alle Rechte vorbehalten.
            </p>
            <div className="flex gap-6">
              <Link href="/impressum">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer" data-testid="link-impressum">
                  Impressum
                </span>
              </Link>
              <Link href="/datenschutz">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer" data-testid="link-datenschutz">
                  Datenschutz
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
