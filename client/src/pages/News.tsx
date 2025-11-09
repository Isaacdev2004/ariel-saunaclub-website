import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Calendar } from "lucide-react";

export default function News() {
  const newsItems = [
    {
      date: "15. November 2024",
      title: "Neuer Wellnessbereich eröffnet",
      content: "Wir freuen uns, unseren erweiterten Wellnessbereich mit zusätzlichen Ruheräumen und einer neuen Dampfsauna präsentieren zu können. Genießen Sie noch mehr Entspannung und Komfort.",
    },
    {
      date: "1. November 2024",
      title: "Mittwochs-Special verlängert",
      content: "Aufgrund der großen Nachfrage verlängern wir unser beliebtes Mittwochs-Special. Profitieren Sie jeden Mittwoch von unserem Sonderpreis von nur 50€ für den ganzen Tag.",
    },
    {
      date: "20. Oktober 2024",
      title: "Neue VIP-Räume verfügbar",
      content: "Unser exklusiver VIP-Bereich wurde um zwei weitere luxuriös ausgestattete Zimmer erweitert. Buchen Sie jetzt Ihr privates Wellness-Erlebnis auf höchstem Niveau.",
    },
    {
      date: "5. Oktober 2024",
      title: "Erweiterte Öffnungszeiten",
      content: "Ab sofort haben wir an Wochenenden noch länger für Sie geöffnet. Freitags und samstags können Sie uns nun bis 5:00 Uhr morgens besuchen.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="py-12 sm:py-24 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-6xl font-serif font-bold mb-6" data-testid="text-page-title">
              News & Events
            </h1>
            <p className="text-lg text-muted-foreground" data-testid="text-intro">
              Bleiben Sie informiert über Neuigkeiten, Events und besondere Angebote im Ariel Saunaclub Worms.
            </p>
          </motion.div>

          <div className="space-y-8">
            {newsItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 sm:p-8 hover-elevate">
                  <div className="flex items-center gap-2 text-sm text-primary mb-3">
                    <Calendar className="h-4 w-4" />
                    <span data-testid={`news-date-${index}`}>{item.date}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-4" data-testid={`news-title-${index}`}>
                    {item.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`news-content-${index}`}>
                    {item.content}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
