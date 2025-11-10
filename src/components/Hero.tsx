import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Calendar } from "lucide-react";
import heroImage from "@/assets/hero-salon.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Luxury salon interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* Heading */}
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
              Book your next beauty appointment
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80">
              Discover top-rated salons and stylists in your area
            </p>
          </div>

          {/* Search Bar */}
          <div className="bg-card/95 backdrop-blur-lg p-6 rounded-2xl shadow-elegant animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Location"
                  className="pl-10 h-12 border-border/50 bg-background/50"
                />
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Service (e.g., Hair, Nails)"
                  className="pl-10 h-12 border-border/50 bg-background/50"
                />
              </div>

              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="date"
                  className="pl-10 h-12 border-border/50 bg-background/50"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <Button variant="hero" size="lg" className="flex-1">
                <Search className="h-5 w-5 mr-2" />
                Find a Salon
              </Button>
              <Button variant="outline" size="lg" className="flex-1">
                List Your Salon
              </Button>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="flex flex-wrap justify-center gap-3 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            {["Hair", "Nails", "Spa", "Barber", "Makeup", "Massage"].map((category) => (
              <Button
                key={category}
                variant="secondary"
                size="sm"
                className="rounded-full hover:shadow-md"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
