import { Link, useLocation } from "wouter";
import { assets } from "@/lib/assets";
import { Menu, X, Phone, MapPin, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/about", label: "About" },
    { href: "/feedback", label: "Feedback" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/80 backdrop-blur-md shadow-sm border-b" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2">
              <img src={assets.logo} alt="Logo" className="h-10 w-10 rounded-full object-cover border-2 border-primary" />
              <div className="flex flex-col">
                <span className={`font-heading font-bold leading-none ${isScrolled ? "text-foreground" : "text-white drop-shadow-md"}`}>
                  HALL-12
                </span>
                <span className={`text-[10px] font-medium ${isScrolled ? "text-muted-foreground" : "text-white/90 drop-shadow-md"}`}>
                  DAFFODILL'S FOODS
                </span>
              </div>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location === link.href
                      ? "text-primary font-bold"
                      : isScrolled
                      ? "text-foreground"
                      : "text-white drop-shadow-md"
                  }`}
                >
                  {link.label}
                </a>
              </Link>
            ))}
          </nav>

          {/* Mobile Nav */}
          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-primary">
                <Menu className={`h-6 w-6 ${!isScrolled && "text-white"}`} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-8 mt-8">
                <div className="flex flex-col items-center gap-2 mb-4">
                   <img src={assets.logo} alt="Logo" className="h-20 w-20 rounded-full border-4 border-primary/20" />
                   <h3 className="font-heading font-bold text-xl">HALL-12 Canteen</h3>
                </div>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href}>
                      <a
                        className={`text-lg font-medium px-4 py-2 rounded-md transition-colors ${
                          location === link.href
                            ? "bg-primary/10 text-primary"
                            : "hover:bg-muted"
                        }`}
                        onClick={() => setIsMobileOpen(false)}
                      >
                        {link.label}
                      </a>
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12 border-t border-border/50">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          
          {/* Column 1: Info */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-4 text-primary">HALL-12 Canteen</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Fueling the Engineering Souls with high-quality, hygienic food.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <MapPin className="h-4 w-4 text-primary" />
              <a href="https://maps.app.goo.gl/61oVW3TDouptnYjg7" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                Hall-12, NIT Durgapur
              </a>
            </div>
          </div>

          {/* Column 2: Delivery & Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Delivery & Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>Delivery (Prepay): <a href="tel:6296336890" className="font-medium hover:text-primary">6296336890</a></span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MessageCircle className="h-4 w-4 text-green-500" />
                <span>Complaints: <a href="https://wa.me/919056011913" target="_blank" rel="noreferrer" className="font-medium hover:text-green-500">+91-9056011913</a></span>
              </div>
            </div>
          </div>

          {/* Column 3: Developer */}
          <div className="md:text-right">
            <h4 className="font-heading font-bold text-lg mb-4">Developed By</h4>
            <p className="text-sm font-medium">Bibek Yadav</p>
            <p className="text-xs text-muted-foreground">CSE, Final Year</p>
            <p className="text-xs text-muted-foreground mt-4">© 2025 Daffodill's Foods</p>
          </div>

        </div>
      </footer>
    </div>
  );
}
