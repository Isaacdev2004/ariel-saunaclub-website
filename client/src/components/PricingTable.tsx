import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

interface PricingFeature {
  text: string;
}

interface PricingTier {
  title: string;
  price: string;
  period?: string;
  features: PricingFeature[];
  highlighted?: boolean;
}

interface PricingTableProps {
  tiers: PricingTier[];
}

export default function PricingTable({ tiers }: PricingTableProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {tiers.map((tier, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Card
            className={`p-6 h-full flex flex-col ${
              tier.highlighted ? "border-primary border-2" : ""
            }`}
            data-testid={`pricing-tier-${index}`}
          >
            <h3 className="text-xl font-serif font-bold mb-2" data-testid={`tier-title-${index}`}>
              {tier.title}
            </h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-primary" data-testid={`tier-price-${index}`}>
                {tier.price}
              </span>
              {tier.period && (
                <span className="text-muted-foreground ml-2" data-testid={`tier-period-${index}`}>
                  {tier.period}
                </span>
              )}
            </div>
            <ul className="space-y-3 flex-1">
              {tier.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm" data-testid={`tier-${index}-feature-${featureIndex}`}>
                    {feature.text}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
