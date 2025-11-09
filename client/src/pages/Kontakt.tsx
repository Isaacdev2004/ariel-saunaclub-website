import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Kontakt() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-12 sm:py-24 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-6xl font-serif font-bold mb-6" data-testid="text-page-title">
              Kontakt & Anfahrt
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-intro">
              Haben Sie Fragen oder möchten Sie uns besuchen? Kontaktieren Sie uns oder finden Sie den Weg zu uns.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-serif font-bold mb-6" data-testid="text-contact-form-title">
                Kontaktformular
              </h2>
              <ContactForm />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-serif font-bold mb-6" data-testid="text-contact-info-title">
                  Kontaktinformationen
                </h2>
                <div className="space-y-4">
                  <Card className="p-6">
                    <div className="flex items-start gap-4">
                      <MapPin className="h-6 w-6 text-primary shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold mb-2">Adresse</h3>
                        <p className="text-muted-foreground" data-testid="text-address">
                          Ariel Saunaclub Worms<br />
                          AM Gallborn 5<br />
                          67547 Worms<br />
                          Deutschland
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-start gap-4">
                      <Phone className="h-6 w-6 text-primary shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold mb-2">Telefon</h3>
                        <a
                          href="tel:+491234567890"
                          className="text-muted-foreground hover:text-primary transition-colors"
                          data-testid="link-phone"
                        >
                          +49 (0) 123 456 7890
                        </a>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-start gap-4">
                      <Mail className="h-6 w-6 text-primary shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold mb-2">E-Mail</h3>
                        <a
                          href="mailto:info@fkkclubariel.de"
                          className="text-muted-foreground hover:text-primary transition-colors"
                          data-testid="link-email"
                        >
                          info@fkkclubariel.de
                        </a>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-start gap-4">
                      <Clock className="h-6 w-6 text-primary shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold mb-2">Öffnungszeiten</h3>
                        <div className="text-muted-foreground space-y-1">
                          <p data-testid="hours-daily">Täglich: 12:00-4:00 Uhr</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold mb-6" data-testid="text-map-title">
                  Anfahrt
                </h2>
                <Card className="p-2 overflow-hidden">
                  <div className="aspect-[16/9] bg-muted rounded-md flex items-center justify-center">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2583.5!2d8.36!3d49.63!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4797cc1f8f8f8f8f%3A0x0!2s67547%20Worms!5e0!3m2!1sde!2sde!4v1699999999"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-md"
                      data-testid="map-embed"
                    />
                  </div>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
