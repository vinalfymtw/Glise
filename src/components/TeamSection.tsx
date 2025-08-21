import akbarPortrait from "../assets/akbar-portrait.jpg";
import raffaPortrait from "../assets/raffa-portrait.jpg";
import radityaPortrait from "../assets/raditya-portrait.jpg";
import vinoPortrait from "../assets/vino-portrait.jpg";

const teamMembers = [
  {
    name: "Akbar",
    image: akbarPortrait,
    instagram: "@akbar_placeholder"
  },
  {
    name: "Raffa",
    image: raffaPortrait,
    instagram: "@raffa_placeholder"
  },
  {
    name: "Raditya",
    image: radityaPortrait,
    instagram: "@raditya_placeholder"
  },
  {
    name: "Vino",
    image: vinoPortrait,
    instagram: "@vino_placeholder"
  }
];

const TeamSection = () => {
  return (
    <section id="team" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-cosmic-glow">
            The Team Behind the Cosmos
          </h2>
          <p className="text-xl text-muted-foreground">
            Meet the explorers who brought this journey to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className="team-card"
              style={{ 
                animationDelay: `${index * 0.1}s`,
                animation: 'slideUp 0.8s ease-out forwards'
              }}
            >
              <div className="relative w-32 h-32 mx-auto mb-6 overflow-hidden rounded-full planet-shadow">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                {member.name}
              </h3>
              
              <a
                href={`https://www.instagram.com/${member.instagram.replace('@', '')}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-accent-foreground transition-colors duration-200"
              >
                <i className="fab fa-instagram text-xl"></i>
                <span className="font-medium">{member.instagram}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;