import { Button } from "@/components/ui/button";
import { Sparkles, Calendar, User, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-rose p-2 rounded-xl group-hover:shadow-glow transition-all">
              <Sparkles className="h-5 w-5 text-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-coral bg-clip-text text-transparent">
              BeautyReserve
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-foreground/80 hover:text-foreground transition-colors">
              Home
            </Link>
            <Link to="/salons" className="text-foreground/80 hover:text-foreground transition-colors">
              Salons Near Me
            </Link>
            <Link to="/bookings" className="text-foreground/80 hover:text-foreground transition-colors flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              My Bookings
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/account">
                <User className="h-4 w-4" />
                Account
              </Link>
            </Button>
            <Button variant="hero" size="sm" asChild>
              <Link to="/list-salon">List Your Salon</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/50 space-y-3">
            <Link
              to="/"
              className="block px-4 py-2 text-foreground/80 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/salons"
              className="block px-4 py-2 text-foreground/80 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Salons Near Me
            </Link>
            <Link
              to="/bookings"
              className="block px-4 py-2 text-foreground/80 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              My Bookings
            </Link>
            <Link
              to="/account"
              className="block px-4 py-2 text-foreground/80 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Account
            </Link>
            <Button variant="hero" className="w-full" asChild>
              <Link to="/list-salon" onClick={() => setMobileMenuOpen(false)}>
                List Your Salon
              </Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
