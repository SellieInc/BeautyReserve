import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";

interface SalonCardProps {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  location: string;
  services: string[];
  priceRange: string;
  distance?: string;
}

const SalonCard = ({
  id,
  name,
  image,
  rating,
  reviewCount,
  location,
  services,
  priceRange,
  distance,
}: SalonCardProps) => {
  return (
    <Card className="group overflow-hidden hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 bg-card border-border/50">
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
        {distance && (
          <Badge className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm text-foreground border-0">
            <MapPin className="h-3 w-3 mr-1" />
            {distance}
          </Badge>
        )}
      </div>

      <CardContent className="p-5 space-y-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-lg text-foreground line-clamp-1">{name}</h3>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="text-sm font-medium">{rating}</span>
              <span className="text-xs text-muted-foreground">({reviewCount})</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="line-clamp-1">{location}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">{priceRange}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {services.slice(0, 3).map((service) => (
            <Badge key={service} variant="secondary" className="text-xs">
              {service}
            </Badge>
          ))}
          {services.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{services.length - 3} more
            </Badge>
          )}
        </div>

        <Button variant="accent" className="w-full" asChild>
          <Link to={`/salon/${id}`}>View Details & Book</Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default SalonCard;
