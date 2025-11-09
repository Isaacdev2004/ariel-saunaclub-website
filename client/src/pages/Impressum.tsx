import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

export default function Impressum() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-12 sm:py-24 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl sm:text-6xl font-serif font-bold mb-6" data-testid="text-page-title">
              Impressum
            </h1>
          </motion.div>

          <Card className="p-6 sm:p-8">
            <div className="space-y-6 text-muted-foreground">
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Angaben gemäß § 5 TMG</h2>
                <p data-testid="text-company-name">Ariel Saunaclub Worms GmbH</p>
                <p data-testid="text-company-address">
                  Musterstraße 123<br />
                  67547 Worms<br />
                  Deutschland
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Vertreten durch</h2>
                <p data-testid="text-representative">Geschäftsführer: Max Mustermann</p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Kontakt</h2>
                <p>Telefon: <a href="tel:+491234567890" className="text-primary hover:underline" data-testid="link-phone">+49 (0) 123 456 7890</a></p>
                <p>E-Mail: <a href="mailto:info@fkkclubariel.de" className="text-primary hover:underline" data-testid="link-email">info@fkkclubariel.de</a></p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Registereintrag</h2>
                <p>Eintragung im Handelsregister</p>
                <p>Registergericht: Amtsgericht Worms</p>
                <p>Registernummer: HRB 12345</p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Umsatzsteuer-ID</h2>
                <p>Umsatzsteuer-Identifikationsnummer gemäß §27 a Umsatzsteuergesetz:</p>
                <p>DE123456789</p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
                <p>Max Mustermann</p>
                <p>Musterstraße 123</p>
                <p>67547 Worms</p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Haftungsausschluss</h2>
                <h3 className="font-semibold text-foreground mt-4 mb-2">Haftung für Inhalte</h3>
                <p className="text-sm">
                  Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
