import HeroSection from "../components/HeroSection";
import PlanetsSection from "../components/PlanetsSection";
import TeamSection from "../components/TeamSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <PlanetsSection />
      <TeamSection />
    </div>
  );
};

export default Index;
