import sunImage from "../assets/sun.jpg";
import mercuryImage from "../assets/mercury.jpg";
import venusImage from "../assets/venus.jpg";
import earthImage from "../assets/earth.jpg";
import marsImage from "../assets/mars.jpg";
import jupiterImage from "../assets/jupiter.jpg";
import saturnImage from "../assets/saturn.jpg";
import uranusImage from "../assets/uranus.jpg";
import neptuneImage from "../assets/neptune.jpg";

const planets = [
  {
    name: "Sun",
    image: sunImage,
    fact: "The heart of our system, a dazzling ball of plasma."
  },
  {
    name: "Mercury",
    image: mercuryImage,
    fact: "The smallest planet, scorched by solar winds."
  },
  {
    name: "Venus",
    image: venusImage,
    fact: "The hottest planet with crushing atmospheric pressure."
  },
  {
    name: "Earth",
    image: earthImage,
    fact: "Our home, the pale blue dot teeming with life."
  },
  {
    name: "Mars",
    image: marsImage,
    fact: "The red planet where rovers explore ancient secrets."
  },
  {
    name: "Jupiter",
    image: jupiterImage,
    fact: "The king of planets, a massive gas giant with storms."
  },
  {
    name: "Saturn",
    image: saturnImage,
    fact: "Adorned with magnificent rings of ice and rock."
  },
  {
    name: "Uranus",
    image: uranusImage,
    fact: "The tilted ice giant rolling through space sideways."
  },
  {
    name: "Neptune",
    image: neptuneImage,
    fact: "The windiest planet in our solar system."
  }
];

const PlanetsSection = () => {
  return (
    <section id="planets" className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-cosmic-glow">
            Celestial Bodies
          </h2>
          <p className="text-xl text-muted-foreground">
            Discover the magnificent worlds of our solar system
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {planets.map((planet, index) => (
            <div
              key={planet.name}
              className="planet-card group"
              style={{ 
                animationDelay: `${index * 0.1}s`,
                animation: 'fadeIn 0.8s ease-out forwards'
              }}
            >
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={planet.image}
                  alt={planet.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              
              <h3 className="text-2xl font-semibold mb-2 text-foreground">
                {planet.name}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {planet.fact}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlanetsSection;