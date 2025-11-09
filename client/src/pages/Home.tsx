import Hero from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Clock, Euro, Sparkles } from "lucide-react";
import heroImage from "@assets/generated_images/Luxury_spa_sauna_interior_de733e92.png";
import barImage from "@assets/generated_images/Upscale_bar_interior_9e820162.png";
import poolImage from "@assets/generated_images/Luxury_pool_at_night_3b29d5ab.png";
import vipImage from "@assets/generated_images/VIP_lounge_interior_a4fde8c9.png";

export default function Home() {
  const features = [
    {
      title: "Der Club",
      description: "Was bietet das Ariel? Detaillierte Infos zu den diversen Bereichen unseres Saunaclubs. Ob Wellness oder kulinarische Highlights, für jeden Geschmack ist etwas dabei.",
      link: "/club-infos",
      linkText: "Club Details",
      icon: Sparkles,
    },
    {
      title: "Wellness",
      description: "Erlebe Entspannung pur in unserem modernen Wellnessbereich mit Sauna und gemütlichen Ruhezonen – der ideale Ort, um den Alltag hinter Dir zu lassen.",
      link: "/galerie",
      linkText: "Wellnessbereich ansehen",
      icon: Sparkles,
    },
    {
      title: "Bar",
      description: "An unserer stilvollen Bar servieren wir erfrischende Drinks und kleine Snacks – perfekt, um in angenehmer Gesellschaft den Abend zu genießen.",
      link: "/club-infos",
      linkText: "Bar & Getränke",
      icon: Sparkles,
    },
    {
      title: "Pool",
      description: "Entspanne in unserem luxuriösen Pool-Bereich mit beheiztem Außenpool, Whirlpools und großzügiger Liegewiese.",
      link: "/club-infos",
      linkText: "Pool Bereich",
      icon: Sparkles,
    },
    {
      title: "VIP",
      description: "Für alle die sich etwas besonderes gönnen möchten steht unser VIP Bereich zur Verfügung mit exklusiv luxuriös ausgestatteten, privaten Zimmern.",
      link: "/club-infos",
      linkText: "VIP Bereich",
      icon: Sparkles,
    },
  ];

  return (
    <div className="min-h-screen">
      <Hero
        backgroundImage={heroImage}
        title="Ariel Saunaclub Worms"
        subtitle="Ariel – Dein exklusiver Saunaclub in Worms. Erlebe sinnliche Momente, entspannte Stunden und stilvolle Atmosphäre – ganz in Deiner Nähe."
        ctaText="Anfahrt"
        ctaLink="/kontakt"
      />

      <section className="py-12 sm:py-24 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-intro">
              Im Ariel Saunaclub Worms erwarten Dich pure Entspannung und erotische Begegnungen auf höchstem Niveau. Genieße unseren modernen Wellnessbereich mit Sauna und gemütlichen Ruhezonen – der ideale Ort, um den Alltag hinter Dir zu lassen.
              <br /><br />
              An unserer stilvollen Bar servieren wir erfrischende Drinks und kleine Snacks – perfekt, um in angenehmer Gesellschaft den Abend zu genießen.
              <br /><br />
              Ob für ein paar Stunden oder eine ganze Nacht – im Ariel Saunaclub erlebst Du Wohlfühlen, Erotik und Entspannung in einzigartiger Kombination.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <Card className="p-8 max-w-2xl mx-auto">
              <div className="flex items-center gap-3 mb-4 justify-center">
                <Clock className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-serif font-bold" data-testid="text-hours-title">Öffnungszeiten</h3>
              </div>
              <div className="space-y-2 text-center">
                <p className="text-xl text-foreground" data-testid="hours-daily">
                  Täglich von <span className="font-bold text-primary">12:00-4:00 Uhr</span>
                </p>
              </div>
            </Card>
          </motion.div>

          <div className="text-center mb-12">
            <div className="inline-block">
              <Sparkles className="h-8 w-8 text-primary mx-auto mb-4" />
              <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4" data-testid="text-info-title">
                FKK Club Information
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover-elevate active-elevate-2">
                  <h3 className="text-2xl font-serif font-bold mb-3" data-testid={`feature-title-${index}`}>
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground mb-4" data-testid={`feature-description-${index}`}>
                    {feature.description}
                  </p>
                  <Link href={feature.link}>
                    <Button variant="outline" data-testid={`button-feature-${index}`}>
                      {feature.linkText}
                    </Button>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-24 px-4 sm:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4" data-testid="text-faq-title">
              FAQ
            </h2>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-3" data-testid="faq-price-question">
                  Was kostet der Eintritt im Ariel Saunaclub?
                </h3>
                <p className="text-muted-foreground" data-testid="faq-price-answer">
                  Es ist lediglich ein Kostenbeitrag für Handtücher und Badeschuhe zu entrichten (20,00 Euro). Optional können Sie auch gerne einen Bademantel von uns leihen (6,00 Euro).
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-3" data-testid="faq-hours-question">
                  Wie sind die Öffnungszeiten?
                </h3>
                <p className="text-muted-foreground" data-testid="faq-hours-answer">
                  Unsere Öffnungszeiten sind täglich von 12:00-4:00 Uhr.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-3" data-testid="faq-what-question">
                  Was ist ein FKK Saunaclub?
                </h3>
                <p className="text-muted-foreground" data-testid="faq-what-answer">
                  Man kann sich einen FKK-Club oder auch Saunaclub als eine Mischung aus Wellnessbereich und Bar vorstellen. Hier gibt es alles um es sich so richtig gut gehen zu lassen: Sauna, Dampfbad, Whirlpool, Pool, Getränke und eine entspannte Atmosphäre.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-3" data-testid="faq-bring-question">
                  Muss ich einen Bademantel oder Handtücher mitbringen?
                </h3>
                <p className="text-muted-foreground" data-testid="faq-bring-answer">
                  Nein, Sie erhalten am Empfang frische Handtücher und desinfizierte Badeschuhe. Optional können Sie auch einen Bademantel von uns leihen. Auch einem spontanen Besuch steht also nichts im Wege.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-24 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 bg-card border-primary/20">
              <h2 className="text-2xl font-serif font-bold mb-6 text-center" data-testid="text-hinweis-title">
                Hinweis zu den weiblichen Gästen
              </h2>
              <p className="text-muted-foreground leading-relaxed" data-testid="text-hinweis-content">
                Wir weisen darauf hin, dass die anwesenden weiblichen Gäste nicht als Mitarbeiterinnen des Ariel Saunaclub tätig sind, sondern als selbständige Unternehmerinnen, in eigenem Namen und auf eigene Rechnung.
                <br /><br />
                Sämtliche angebotenen und kostenpflichtigen Dienstleistungen werden als Geschäftsbeziehung ausschließlich zwischen diesen Unternehmerinnen und den männlichen Gästen eingegangen.
                <br /><br />
                Der Ariel Saunaclub hat keinen Einfluss auf die Ausgestaltung und Abwicklung.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-24 px-4 sm:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-center mb-12" data-testid="text-gallery-title">
            Club Impressionen
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { src: heroImage, alt: "Sauna" },
              { src: barImage, alt: "Bar" },
              { src: poolImage, alt: "Pool" },
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="aspect-[4/3] overflow-hidden rounded-md"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                  data-testid={`gallery-preview-${index}`}
                />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/galerie">
              <Button variant="default" size="lg" data-testid="button-view-gallery">
                Galerie Bilder
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
