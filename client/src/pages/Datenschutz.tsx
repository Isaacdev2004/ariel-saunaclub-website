import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

export default function Datenschutz() {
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
              Datenschutzerklärung
            </h1>
          </motion.div>

          <Card className="p-6 sm:p-8">
            <div className="space-y-6 text-muted-foreground">
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">1. Datenschutz auf einen Blick</h2>
                <h3 className="font-semibold text-foreground mt-4 mb-2">Allgemeine Hinweise</h3>
                <p className="text-sm">
                  Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">2. Datenerfassung auf dieser Website</h2>
                <h3 className="font-semibold text-foreground mt-4 mb-2">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h3>
                <p className="text-sm mb-4">
                  Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
                </p>
                
                <h3 className="font-semibold text-foreground mt-4 mb-2">Wie erfassen wir Ihre Daten?</h3>
                <p className="text-sm mb-4">
                  Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
                </p>
                <p className="text-sm">
                  Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">3. Cookies</h2>
                <p className="text-sm">
                  Diese Website verwendet Cookies. Cookies sind kleine Textdateien, die auf Ihrem Endgerät gespeichert werden und die Ihr Browser speichert. Cookies richten auf Ihrem Endgerät keinen Schaden an und enthalten keine Viren.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">4. Kontaktformular</h2>
                <p className="text-sm">
                  Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">5. Ihre Rechte</h2>
                <p className="text-sm mb-2">
                  Sie haben jederzeit das Recht:
                </p>
                <ul className="list-disc list-inside text-sm space-y-1 ml-4">
                  <li>Auskunft über Ihre bei uns gespeicherten Daten zu erhalten</li>
                  <li>Berichtigung unrichtiger Daten zu verlangen</li>
                  <li>Löschung Ihrer Daten zu verlangen</li>
                  <li>Einschränkung der Datenverarbeitung zu verlangen</li>
                  <li>Widerspruch gegen die Verarbeitung einzulegen</li>
                  <li>Datenübertragbarkeit zu verlangen</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">6. Kontakt</h2>
                <p className="text-sm">
                  Bei Fragen zur Erhebung, Verarbeitung oder Nutzung Ihrer personenbezogenen Daten, bei Auskünften, Berichtigung, Sperrung oder Löschung von Daten wenden Sie sich bitte an:
                </p>
                <p className="text-sm mt-2">
                  Ariel Saunaclub Worms GmbH<br />
                  Musterstraße 123<br />
                  67547 Worms<br />
                  E-Mail: <a href="mailto:datenschutz@arielfkk.de" className="text-primary hover:underline">datenschutz@arielfkk.de</a>
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
