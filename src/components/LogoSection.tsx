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
    <section className="py-8 border-b border-border/30 bg-muted/30">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm text-muted-foreground mb-6">
          Trusted by innovative companies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {logos.map((logo) => (
            <div
              key={logo.alt}
              className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-10 md:h-12 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoSection;
