import altAlpha from "@/assets/logos/alt_alpha.png";
import bennett from "@/assets/logos/bennett.jpeg";
import centrum from "@/assets/logos/centrum.png";
import fairfest from "@/assets/logos/fairfest.png";
import hermannSons from "@/assets/logos/hermann_sons.svg";
import modernHiring from "@/assets/logos/modern_hiring.jpeg";
import wizowl from "@/assets/logos/wizowl.webp";

const logos = [
  { src: altAlpha, alt: "Alpha Alternatives" },
  { src: bennett, alt: "Bennett University" },
  { src: centrum, alt: "Centrum" },
  { src: fairfest, alt: "Fairfest Media Limited" },
  { src: hermannSons, alt: "Hermann Sons" },
  { src: modernHiring, alt: "Modern Hiring" },
  { src: wizowl, alt: "Wizowl Solution" },
];

const LogoSection = () => {
  return (
    <section className="py-8 border-b border-border/30 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm text-muted-foreground mb-6">
          Trusted by innovative companies
        </p>
      </div>
      <div className="relative">
        {/* Gradient overlays for smooth fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-muted/30 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-muted/30 to-transparent z-10 pointer-events-none" />
        
        {/* Marquee container */}
        <div className="flex animate-marquee">
          {/* First set of logos */}
          <div className="flex shrink-0 items-center gap-12 md:gap-16 px-6">
            {logos.map((logo) => (
              <div
                key={logo.alt}
                className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-10 md:h-12 w-auto object-contain min-w-[100px]"
                />
              </div>
            ))}
          </div>
          {/* Duplicate set for seamless loop */}
          <div className="flex shrink-0 items-center gap-12 md:gap-16 px-6">
            {logos.map((logo) => (
              <div
                key={`${logo.alt}-duplicate`}
                className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-10 md:h-12 w-auto object-contain min-w-[100px]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoSection;
