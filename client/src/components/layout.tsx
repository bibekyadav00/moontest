import { Link, useLocation } from "wouter";
import { assets } from "@/lib/assets";
import { Menu, X, Phone, MapPin, MessageCircle, Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useTheme } from "@/components/theme-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { setTheme, theme } = useTheme();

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
    <div className="min-h-screen flex flex-col bg-background font-sans transition-colors duration-300">
      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? "bg-background/80 backdrop-blur-xl shadow-sm border-border/50 py-2" 
            : "bg-transparent border-transparent py-4"
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/50 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img src={assets.logo} alt="Logo" className="relative h-12 w-12 rounded-full object-cover border-2 border-primary/50 shadow-lg group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="flex flex-col">
                <span className={`font-heading font-bold leading-none text-lg tracking-tight transition-colors duration-300 ${isScrolled ? "text-foreground" : "text-white drop-shadow-md"}`}>
                  HALL-12
                </span>
                <span className={`text-[10px] font-medium tracking-wider uppercase transition-colors duration-300 ${isScrolled ? "text-muted-foreground" : "text-white/80 drop-shadow-md"}`}>
                  Daffodill's Foods
                </span>
              </div>
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex items-center gap-1 bg-background/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <a
                    className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 ${
                      location === link.href
                        ? "bg-primary text-primary-foreground shadow-md transform scale-105"
                        : isScrolled
                        ? "text-foreground/80 hover:text-primary hover:bg-primary/10"
                        : "text-white/90 hover:text-white hover:bg-white/20"
                    }`}
                  >
                    {link.label}
                  </a>
                </Link>
              ))}
            </nav>

            {/* Theme Toggle */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className={`rounded-full transition-colors duration-300 ${!isScrolled && "text-white hover:bg-white/20"}`}>
                  <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                  <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-xl border-border/50 backdrop-blur-xl bg-background/95">
                <DropdownMenuItem onClick={() => setTheme("light")}>Light</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>Dark</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>System</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Nav */}
          <div className="flex items-center gap-2 md:hidden">
             {/* Mobile Theme Toggle */}
             <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={`rounded-full ${!isScrolled && "text-white hover:bg-white/20"}`}
             >
                <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
             </Button>

            <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={`text-primary hover:bg-primary/20 ${!isScrolled && "text-white hover:bg-white/20"}`}>
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] border-l border-primary/20 bg-background/95 backdrop-blur-xl">
                <div className="flex flex-col gap-8 mt-8">
                  <div className="flex flex-col items-center gap-4 mb-4">
                    <div className="relative">
                       <div className="absolute inset-0 bg-primary blur-xl opacity-20 rounded-full" />
                       <img src={assets.logo} alt="Logo" className="relative h-24 w-24 rounded-full border-4 border-primary/20 shadow-xl" />
                    </div>
                     <div className="text-center">
                       <h3 className="font-heading font-bold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-500">HALL-12</h3>
                       <p className="text-sm text-muted-foreground">Daffodill's Foods</p>
                     </div>
                  </div>
                  <nav className="flex flex-col gap-2 px-4">
                    {navLinks.map((link) => (
                      <Link key={link.href} href={link.href}>
                        <a
                          className={`text-lg font-medium px-6 py-3 rounded-xl transition-all duration-300 flex items-center justify-between group ${
                            location === link.href
                              ? "bg-primary/10 text-primary border border-primary/20"
                              : "hover:bg-muted text-foreground/80"
                          }`}
                          onClick={() => setIsMobileOpen(false)}
                        >
                          {link.label}
                          {location === link.href && <div className="h-2 w-2 rounded-full bg-primary" />}
                        </a>
                      </Link>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-card text-card-foreground py-16 border-t border-border/50 relative overflow-hidden">
        {/* Abstract background decoration */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12 relative z-10">
          
          {/* Column 1: Info */}
          <div className="space-y-6">
            <div>
              <h3 className="font-heading font-bold text-2xl mb-2 text-primary">HALL-12 Canteen</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                Experience the taste of home with our hygienic, high-quality meals. Fueling engineering souls, one plate at a time.
              </p>
            </div>
            <div className="flex items-start gap-3 text-sm text-muted-foreground group">
              <div className="bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-colors">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <a href="https://maps.app.goo.gl/61oVW3TDouptnYjg7" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors mt-1">
                Hall-12, NIT Durgapur<br/>
                West Bengal, India
              </a>
            </div>
          </div>

          {/* Column 2: Delivery & Contact */}
          <div className="space-y-6">
            <h4 className="font-heading font-bold text-lg relative inline-block">
              Quick Contact
              <span className="absolute -bottom-1 left-0 w-1/2 h-0.5 bg-primary rounded-full" />
            </h4>
            <div className="space-y-4">
              <a href="tel:6296336890" className="flex items-center gap-4 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-all group border border-transparent hover:border-primary/20">
                <div className="bg-primary/10 p-2 rounded-full group-hover:bg-primary text-primary group-hover:text-primary-foreground transition-colors">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Delivery (Prepay)</p>
                  <p className="font-bold text-foreground">6296336890</p>
                </div>
              </a>
              
              <a href="https://wa.me/919056011913" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-3 rounded-xl bg-green-500/5 hover:bg-green-500/10 transition-all group border border-transparent hover:border-green-500/20">
                <div className="bg-green-500/10 p-2 rounded-full group-hover:bg-green-500 text-green-600 group-hover:text-white transition-colors">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Complaints & Feedback</p>
                  <p className="font-bold text-foreground">+91-9056011913</p>
                </div>
              </a>
            </div>
          </div>

          {/* Column 3: Developer */}
          <div className="md:text-right space-y-4 flex flex-col md:items-end">
            <h4 className="font-heading font-bold text-lg">Developed By</h4>
            <div className="bg-card border border-border/50 p-4 rounded-2xl shadow-sm inline-block text-left md:text-right">
              <p className="text-base font-bold text-foreground">Bibek Yadav</p>
              <p className="text-xs text-primary font-medium">CSE, Final Year</p>
            </div>
            <p className="text-xs text-muted-foreground pt-8">© 2025 Daffodill's Foods. All rights reserved.</p>
          </div>

        </div>
      </footer>
    </div>
  );
}
