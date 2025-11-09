import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Sparkles, Wine, Waves, Crown } from "lucide-react";
import saunaImage from "@assets/generated_images/Spa_relaxation_area_80cd69e8.png";
import barImage from "@assets/generated_images/Upscale_bar_interior_9e820162.png";
import poolImage from "@assets/generated_images/Luxury_pool_at_night_3b29d5ab.png";
import vipImage from "@assets/generated_images/VIP_lounge_interior_a4fde8c9.png";

export default function ClubInfos() {
  const sections = [
    {
      icon: Sparkles,
      title: "Wellness",
      description: "Erlebe Entspannung pur in unserem modernen Wellnessbereich mit Sauna und gemütlichen Ruhezonen – der ideale Ort, um den Alltag hinter Dir zu lassen.",
      image: saunaImage,
      features: [
        "Finnische Sauna",
        "Dampfbad",
        "Whirlpools",
        "Ruheräume",
        "Entspannungsbereich",
        "Moderne Ausstattung",
      ],
    },
    {
      icon: Wine,
      title: "Bar",
      description: "An unserer stilvollen Bar servieren wir erfrischende Drinks und kleine Snacks – perfekt, um in angenehmer Gesellschaft den Abend zu genießen.",
      image: barImage,
      features: [
        "Erfrischende Drinks",
        "Kleine Snacks",
        "Cocktails & Longdrinks",
        "Softdrinks",
        "Kaffeespezialitäten",
        "Gemütliche Atmosphäre",
      ],
    },
    {
      icon: Waves,
      title: "Pool",
      description: "Entspanne in unserem luxuriösen Pool-Bereich mit beheiztem Außenpool, Whirlpools und großzügiger Liegewiese.",
      image: poolImage,
      features: [
        "Beheizter Außenpool",
        "Mehrere Whirlpools",
        "Großzügige Liegewiese",
        "Poolbar",
        "Sonnenterrasse",
        "Entspannungsbereich",
      ],
    },
    {
      icon: Crown,
      title: "VIP Bereich",
      description: "Für alle die sich etwas besonderes gönnen möchten steht unser VIP Bereich zur Verfügung mit exklusiv luxuriös ausgestatteten, privaten Zimmern.",
      image: vipImage,
      features: [
        "Private Lounge",
        "Exklusive Zimmer",
        "Luxuriöse Ausstattung",
        "Diskreter Service",
        "Premium-Ambiente",
        "Separater Bereich",
      ],
    },
  ];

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
              Club Infos
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-intro">
              Was bietet das Ariel Saunaclub? Detaillierte Infos zu den diversen Bereichen unseres FKK Clubs. Ob Wellness, Party oder kulinarische Highlights, für jeden Geschmack ist etwas dabei.
            </p>
          </motion.div>

          <div className="space-y-16">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <section.icon className="h-8 w-8 text-primary" />
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold" data-testid={`section-title-${index}`}>
                      {section.title}
                    </h2>
                  </div>
                  <p className="text-lg text-muted-foreground mb-6" data-testid={`section-description-${index}`}>
                    {section.description}
                  </p>
                  <Card className="p-6">
                    <ul className="space-y-2">
                      {section.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-3">
                          <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                          <span data-testid={`feature-${index}-${featureIndex}`}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <div className="aspect-[4/3] overflow-hidden rounded-md">
                    <img
                      src={section.image}
                      alt={section.title}
                      className="w-full h-full object-cover"
                      data-testid={`section-image-${index}`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
