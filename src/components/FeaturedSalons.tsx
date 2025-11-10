import SalonCard from "@/components/SalonCard";
import salon1 from "@/assets/salon-1.jpg";
import salon2 from "@/assets/salon-2.jpg";
import salon3 from "@/assets/salon-3.jpg";

const featuredSalons = [
  {
    id: "1",
    name: "Elegance Beauty Studio",
    image: salon1,
    rating: 4.9,
    reviewCount: 234,
    location: "Downtown, City Center",
    services: ["Hair Styling", "Coloring", "Treatments", "Makeup"],
    priceRange: "$50 - $200",
    distance: "0.8 km",
  },
  {
    id: "2",
    name: "Luxe Nail Lounge",
    image: salon2,
    rating: 4.8,
    reviewCount: 189,
    location: "Westside Mall Area",
    services: ["Manicure", "Pedicure", "Gel Nails", "Nail Art"],
    priceRange: "$30 - $100",
    distance: "1.2 km",
  },
  {
    id: "3",
    name: "Rose Gold Hair Studio",
    image: salon3,
    rating: 4.9,
    reviewCount: 312,
    location: "Fashion District",
    services: ["Haircut", "Balayage", "Extensions", "Styling"],
    priceRange: "$60 - $300",
    distance: "2.1 km",
  },
];

const FeaturedSalons = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Featured Salons Near You
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the best-rated beauty salons in your area
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredSalons.map((salon) => (
            <SalonCard key={salon.id} {...salon} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSalons;
