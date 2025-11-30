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
    <div className="min-h-screen flex flex-col bg-background font-sans transition-colors duration-300 selection:bg-primary/30">
      {/* Navbar - Floating Pill Design */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
        <header
          className={`w-full max-w-5xl rounded-full transition-all duration-500 border ${
            isScrolled 
              ? "bg-background/80 backdrop-blur-2xl shadow-lg border-border/50 py-2 px-2 md:px-6" 
              : "bg-transparent border-transparent py-4 px-0"
          }`}
        >
          <div className="flex items-center justify-between">
            <Link href="/">
              <a className="flex items-center gap-3 group pl-2">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/50 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <img src={assets.logo} alt="Logo" className="relative h-10 w-10 md:h-12 md:w-12 rounded-full object-cover border-2 border-primary/50 shadow-lg group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="flex flex-col">
                  <span className={`font-heading font-bold leading-none text-lg md:text-xl tracking-tight transition-colors duration-300 ${isScrolled ? "text-foreground" : "text-white drop-shadow-md"}`}>
                    HALL-12
                  </span>
                  <span className={`hidden md:block text-[10px] font-bold tracking-widest uppercase transition-colors duration-300 ${isScrolled ? "text-muted-foreground" : "text-white/80 drop-shadow-md"}`}>
                    Canteen
                  </span>
                </div>
              </a>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-2">
              <nav className="flex items-center gap-1 bg-secondary/50 backdrop-blur-md px-2 py-1.5 rounded-full border border-white/10">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <a
                      className={`text-sm font-medium px-5 py-2 rounded-full transition-all duration-300 relative overflow-hidden group ${
                        location === link.href
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "text-foreground/80 hover:text-foreground hover:bg-background/50"
                      }`}
                    >
                      <span className="relative z-10">{link.label}</span>
                      {location === link.href && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                      )}
                    </a>
                  </Link>
                ))}
              </nav>

              {/* Theme Toggle */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className={`rounded-full h-10 w-10 transition-colors duration-300 ml-2 ${!isScrolled && "text-white hover:bg-white/20"}`}>
                    <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Toggle theme</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="rounded-2xl border-border/50 backdrop-blur-xl bg-background/95">
                  <DropdownMenuItem onClick={() => setTheme("light")}>Light</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("dark")}>Dark</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("system")}>System</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Mobile Nav */}
            <div className="flex items-center gap-2 md:hidden pr-2">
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
                  <Button variant="ghost" size="icon" className={`text-primary hover:bg-primary/20 rounded-full ${!isScrolled && "text-white hover:bg-white/20"}`}>
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full sm:w-[400px] border-l border-primary/20 bg-background/95 backdrop-blur-3xl p-0">
                  <div className="flex flex-col h-full">
                    <div className="flex flex-col items-center justify-center pt-20 pb-10 gap-6 bg-gradient-to-b from-primary/10 to-transparent">
                      <div className="relative">
                        <div className="absolute inset-0 bg-primary blur-2xl opacity-40 rounded-full animate-pulse" />
                        <img src={assets.logo} alt="Logo" className="relative h-28 w-28 rounded-full border-4 border-background shadow-2xl" />
                      </div>
                      <div className="text-center">
                        <h3 className="font-heading font-extrabold text-3xl tracking-tight">HALL-12</h3>
                        <p className="text-primary font-bold uppercase tracking-widest text-xs mt-1">Canteen</p>
                      </div>
                    </div>
                    
                    <nav className="flex flex-col gap-3 px-6 flex-1">
                      {navLinks.map((link, index) => (
                        <Link key={link.href} href={link.href}>
                          <a
                            className={`text-xl font-bold px-6 py-4 rounded-2xl transition-all duration-300 flex items-center justify-between group border ${
                              location === link.href
                                ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
                                : "hover:bg-secondary border-transparent hover:border-border"
                            }`}
                            style={{ animationDelay: `${index * 100}ms` }}
                            onClick={() => setIsMobileOpen(false)}
                          >
                            {link.label}
                            <div className={`h-2 w-2 rounded-full transition-all duration-300 ${location === link.href ? "bg-white" : "bg-transparent group-hover:bg-primary"}`} />
                          </a>
                        </Link>
                      ))}
                    </nav>

                    <div className="p-6 text-center text-muted-foreground text-xs uppercase tracking-widest opacity-50">
                      © 2025 Daffodill's Foods
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </header>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-card text-card-foreground py-20 border-t border-border/50 relative overflow-hidden mt-20">
        {/* Abstract background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
           <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12 relative z-10">
          
          {/* Column 1: Brand */}
          <div className="space-y-6 text-center md:text-left">
            <div>
              <h3 className="font-heading font-black text-3xl mb-2 bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-500">HALL-12</h3>
              <p className="text-sm text-muted-foreground font-medium max-w-xs mx-auto md:mx-0">
                Fueling the engineering souls with taste, hygiene, and love.
              </p>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2 text-sm font-medium">
              <div className="bg-secondary p-2 rounded-full">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <a href="https://maps.app.goo.gl/61oVW3TDouptnYjg7" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                NIT Durgapur Campus
              </a>
            </div>
          </div>

          {/* Column 2: Quick Actions */}
          <div className="flex flex-col items-center md:items-start space-y-6">
             <h4 className="font-heading font-bold text-lg">Connect</h4>
             <div className="flex gap-4">
                <a href="tel:6296336890" className="flex flex-col items-center justify-center h-20 w-20 rounded-2xl bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 group border border-border/50">
                   <Phone className="h-6 w-6 mb-2 group-hover:scale-110 transition-transform" />
                   <span className="text-[10px] font-bold uppercase">Call</span>
                </a>
                <a href="https://wa.me/919056011913" target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center h-20 w-20 rounded-2xl bg-secondary hover:bg-green-500 hover:text-white transition-all duration-300 group border border-border/50">
                   <MessageCircle className="h-6 w-6 mb-2 group-hover:scale-110 transition-transform" />
                   <span className="text-[10px] font-bold uppercase">Chat</span>
                </a>
             </div>
          </div>

          {/* Column 3: Credits */}
          <div className="text-center md:text-right flex flex-col justify-between h-full">
            <div>
              <h4 className="font-heading font-bold text-lg mb-2">Crafted By</h4>
              <div className="inline-block bg-gradient-to-r from-secondary to-secondary/50 px-4 py-2 rounded-xl border border-border/50">
                <p className="text-base font-black text-foreground">Bibek Yadav</p>
                <p className="text-[10px] text-primary font-bold uppercase tracking-widest">CSE • Final Year</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground font-medium mt-8">© 2025 Daffodill's Foods</p>
          </div>

        </div>
      </footer>
    </div>
  );
}
