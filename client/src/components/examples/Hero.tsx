import Hero from "../Hero";
import heroImage from "@assets/generated_images/Luxury_spa_sauna_interior_de733e92.png";

export default function HeroExample() {
  return (
    <Hero
      backgroundImage={heroImage}
      title="Ariel Saunaclub Worms"
      subtitle="Der ultimative Saunaclub Genuss bei Frankfurt"
      ctaText="Mehr erfahren"
      ctaLink="/club-infos"
    />
  );
}
