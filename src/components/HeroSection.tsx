import { useEffect, useState } from "react";

const HeroSection = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-space-gradient">
      {/* Animated starfield background */}
      <div className="starfield opacity-60"></div>
      
      {/* Solar system visualization */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative w-96 h-96 mb-12">
          {/* Sun at center */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-star-glow rounded-full star-glow animate-pulse"></div>
          </div>
          
          {/* Planet orbits */}
          {[
            { size: 80, speed: '10s', planetColor: 'bg-gray-400' },  // Mercury
            { size: 120, speed: '15s', planetColor: 'bg-yellow-300' }, // Venus
            { size: 160, speed: '20s', planetColor: 'bg-blue-500' },   // Earth
            { size: 200, speed: '25s', planetColor: 'bg-red-500' },    // Mars
            { size: 280, speed: '40s', planetColor: 'bg-orange-400' }, // Jupiter
            { size: 320, speed: '50s', planetColor: 'bg-yellow-600' }, // Saturn
            { size: 360, speed: '60s', planetColor: 'bg-blue-300' },  // Uranus
            { size: 380, speed: '70s', planetColor: 'bg-blue-700' },  // Neptune
          ].map((orbit, index) => (
            <div
              key={index}
              className="orbit"
              style={{
                width: `${orbit.size}px`,
                height: `${orbit.size}px`,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                animationDuration: orbit.speed,
              }}
            >
              <div className={`planet ${orbit.planetColor} shadow-lg`}></div>
            </div>
          ))}
        </div>

        {/* Hero text */}
        <div className={`text-center ${mounted ? 'fade-in' : 'opacity-0'}`}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-cosmic-glow">
            Our Solar System
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-light">
            A journey through our cosmic neighborhood
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-foreground rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;