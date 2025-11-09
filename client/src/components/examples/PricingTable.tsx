import PricingTable from "../PricingTable";

export default function PricingTableExample() {
  const tiers = [
    {
      title: "Tagesticket",
      price: "65€",
      features: [
        { text: "Ganztägiger Eintritt" },
        { text: "Alle Wellness-Bereiche" },
        { text: "Softdrinks & Kaffee" },
        { text: "Buffet inklusive" },
      ],
    },
    {
      title: "Weekend",
      price: "69€",
      features: [
        { text: "Freitag & Samstag" },
        { text: "Alle Wellness-Bereiche" },
        { text: "Softdrinks & Kaffee" },
        { text: "Buffet inklusive" },
      ],
      highlighted: true,
    },
  ];

  return (
    <div className="p-8 bg-background">
      <PricingTable tiers={tiers} />
    </div>
  );
}
