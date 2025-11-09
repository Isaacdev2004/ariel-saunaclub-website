import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

export default function Preise() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-12 sm:py-24 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-6xl font-serif font-bold mb-6" data-testid="text-page-title">
              WÄSCHEPAUSCHALE
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-8 sm:p-12 bg-card">
              <div className="space-y-8">
                <div>
                  <p className="text-lg text-foreground mb-8" data-testid="text-intro">
                    Es ist lediglich ein Kostenbeitrag für Handtücher und Badeschuhe zu entrichten.
                  </p>
                  
                  <div className="flex justify-between items-center py-6 border-b border-border">
                    <span className="text-xl text-foreground" data-testid="price-towels-label">
                      Handtücher und Badeschuhe
                    </span>
                    <span className="text-3xl font-bold text-primary" data-testid="price-towels">
                      20,00 Euro
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center py-6">
                    <span className="text-xl text-foreground" data-testid="price-bathrobe-label">
                      Sie können auch gerne einen Bademantel von uns leihen.
                    </span>
                    <span className="text-3xl font-bold text-primary" data-testid="price-bathrobe">
                      6,00 Euro
                    </span>
                  </div>
                </div>

                <div className="pt-8 border-t border-border">
                  <p className="text-lg text-muted-foreground text-center" data-testid="text-drinks">
                    Getränkepreise entnehmen Sie bitte unserer Getränkekarte.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12 text-center"
          >
            <p className="text-muted-foreground italic">
              * Kein Eintrittsgeld erforderlich
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
