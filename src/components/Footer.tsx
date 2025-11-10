import { Sparkles, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border/50 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-rose p-2 rounded-xl">
                <Sparkles className="h-5 w-5 text-foreground" />
              </div>
              <span className="text-xl font-bold bg-gradient-coral bg-clip-text text-transparent">
                BeautyReserve
              </span>
            </div>
            <p className="text-muted-foreground text-sm">
              Book your next beauty appointment fast, easy, and nearby.
            </p>
            <div className="flex gap-3">
              <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* For Clients */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">For Clients</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/salons" className="hover:text-foreground transition-colors">
                  Find Salons
                </Link>
              </li>
              <li>
                <Link to="/bookings" className="hover:text-foreground transition-colors">
                  My Bookings
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-foreground transition-colors">
                  Account Settings
                </Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-foreground transition-colors">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          {/* For Business */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">For Business</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/list-salon" className="hover:text-foreground transition-colors">
                  List Your Salon
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-foreground transition-colors">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-foreground transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-foreground transition-colors">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Stay Updated</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get beauty tips and exclusive deals
            </p>
            <div className="flex gap-2">
              <Input
                placeholder="Your email"
                className="h-10 bg-background/50 border-border/50"
              />
              <Button variant="hero" size="sm">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 BeautyReserve. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
            <Link to="/faq" className="hover:text-foreground transition-colors">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
