import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { assets } from "@/lib/assets";
import { MapPin, ArrowRight, Clock, Star, Utensils, BookOpen, Phone } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const famousItems = [
  {
    id: 59,
    name: "Mutton Biryani",
    price: 140,
    image: assets.food.muttonBiryani,
    description: "Rich, aromatic rice with tender mutton pieces.",
    rating: 4.8,
  },
  {
    id: 23,
    name: "Mutton Curry",
    price: 150,
    image: assets.food.muttonCurry,
    description: "Spicy, slow-cooked mutton curry.",
    rating: 4.7,
  },
  {
    id: 25,
    name: "Chicken Biryani",
    price: 80,
    image: assets.food.chickenBiryani,
    description: "Classic chicken biryani with fragrant spices.",
    rating: 4.6,
  },
];

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      const hours = now.getHours();
      // Open from 8 AM (8) to 12 AM (0)
      // So open if hours >= 8 or hours === 0 (midnight) or hours < 1 (midnight to 1 AM, maybe? User said 12AM, assume 00:00)
      // Let's strictly follow 8AM to 12AM (Midnight). 12AM is 00:00.
      // So hours >= 8
      if (hours >= 8) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };
    
    checkTime();
    const interval = setInterval(checkTime, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center">
        {/* Background Image with Zoom Effect */}
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background z-10" />
           <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-10" />
           <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            className="w-full h-full"
          >
            <img 
              src={assets.hero3} 
              alt="Hall 12 Canteen" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
        
        <div className="relative z-20 container mx-auto px-4 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            {isOpen ? (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 backdrop-blur-md border border-green-500/30 text-green-100 mb-6">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm font-bold text-white">Serving Fresh Now</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 backdrop-blur-md border border-red-500/30 text-red-100 mb-6">
                <span className="relative flex h-3 w-3">
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <span className="text-sm font-bold text-white">Closed Now</span>
              </div>
            )}

            <h1 className="font-heading font-extrabold text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight text-white drop-shadow-2xl tracking-tight">
              DAFFODILL'S <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">FOODS</span>
            </h1>
            
            <p className="text-xl md:text-3xl font-bold text-white/90 mb-8 drop-shadow-lg max-w-2xl leading-relaxed uppercase tracking-wide">
              FUELING THE ENGINEERING SOULS
            </p>

            {/* Delivery Info & Timings */}
            <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start mb-10">
              <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 text-white shadow-lg">
                <Clock className="h-5 w-5 text-primary" />
                <div className="flex flex-col items-start">
                  <span className="text-xs text-white/60 uppercase tracking-wider font-bold">Opening Hours</span>
                  <span className="text-sm md:text-base font-bold">8:00 AM - 12:00 AM (Midnight)</span>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 text-white shadow-lg">
                <Phone className="h-5 w-5 text-primary" />
                <div className="flex flex-col items-start">
                  <span className="text-xs text-white/60 uppercase tracking-wider font-bold">Delivery</span>
                  <a href="tel:6296336890" className="text-sm md:text-base font-bold hover:text-primary transition-colors">6296336890</a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/menu">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 h-14 rounded-full shadow-xl shadow-primary/20 transition-all hover:scale-105 hover:shadow-2xl">
                  <BookOpen className="mr-2 h-5 w-5" /> View Menu
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 font-bold text-lg px-8 h-14 rounded-full transition-all" asChild>
                <a href="https://maps.app.goo.gl/61oVW3TDouptnYjg7" target="_blank" rel="noreferrer">
                  <MapPin className="mr-2 h-5 w-5" /> Locate Us
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </section>

      {/* Location Card & QR Scanner (Floating overlap) */}
      <section className="relative z-30 -mt-24 container mx-auto px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          {/* Map Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <a 
              href="https://maps.app.goo.gl/61oVW3TDouptnYjg7" 
              target="_blank" 
              rel="noreferrer"
              className="group block h-full"
            >
              <Card className="h-full border-none shadow-2xl bg-card/95 backdrop-blur-xl overflow-hidden hover:shadow-primary/20 transition-all duration-500 ring-1 ring-border/50 rounded-3xl">
                <CardContent className="p-0 flex flex-col md:flex-row h-full min-h-[250px]">
                  {/* Map Image Section */}
                  <div className="relative md:w-1/2 overflow-hidden h-48 md:h-auto">
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10" />
                    <img 
                      src={assets.mapImage} 
                      alt="Location Map" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-center justify-center z-20">
                      <div className="bg-white/90 backdrop-blur-md p-4 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <MapPin className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                  </div>

                  {/* Text Content Section */}
                  <div className="p-8 md:w-1/2 flex flex-col justify-center relative bg-card">
                     <ArrowRight className="absolute top-8 right-8 h-6 w-6 text-primary opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
                    <h3 className="text-2xl font-heading font-bold mb-2 text-foreground">Find Us at Hall-12</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      We are located centrally within the Hall 12 premises.
                    </p>
                    <span className="text-primary font-bold text-sm uppercase tracking-wider flex items-center gap-2 group-hover:gap-3 transition-all">
                      Get Directions <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </a>
          </motion.div>

          {/* QR Scanner Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full border-none shadow-2xl bg-card/95 backdrop-blur-xl overflow-hidden hover:shadow-primary/20 transition-all duration-500 ring-1 ring-border/50 rounded-3xl flex flex-col items-center justify-center p-6 text-center">
              <h3 className="text-xl font-heading font-bold mb-4">Quick Pay</h3>
              <div className="bg-white p-2 rounded-xl shadow-inner mb-4">
                <img src={assets.paymentQr} alt="Scan to Pay" className="w-32 h-32 object-contain" />
              </div>
              <p className="text-sm text-muted-foreground font-medium">Scan to pay via UPI</p>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Famous Items Section */}
      <section className="py-24 bg-secondary/30 relative">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-primary font-bold uppercase tracking-widest text-sm mb-2 block"
            >
              Chef's Specials
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-heading font-bold mb-6"
            >
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">Famous Picks</span>
            </motion.h2>
            <p className="text-muted-foreground text-lg">
              Hand-picked favorites loved by everyone on campus. Tried, tested, and tasted by hundreds daily.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {famousItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <Card className="group overflow-hidden h-full border-none shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-500 bg-card ring-1 ring-border/50 rounded-2xl">
                  <div className="h-64 overflow-hidden relative">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10" />
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-md text-black font-bold px-4 py-1.5 rounded-full text-sm shadow-lg">
                      ₹{item.price}
                    </div>
                    <div className="absolute bottom-4 left-4 z-20 flex items-center gap-1 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-lg text-xs font-bold">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      {item.rating}
                    </div>
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="font-heading text-2xl group-hover:text-primary transition-colors">{item.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6 text-sm leading-relaxed">{item.description}</p>
                    <Link href="/menu">
                      <Button className="w-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-bold rounded-xl py-6">
                        View Menu
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
