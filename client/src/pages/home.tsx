import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { assets } from "@/lib/assets";
import { MapPin, ArrowRight, Clock, Star, BookOpen, Phone, Zap } from "lucide-react";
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
      if (hours >= 8) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };
    
    checkTime();
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full overflow-x-hidden bg-background">
      {/* Hero Section */}
      <section className="relative h-[110vh] w-full overflow-hidden flex items-center justify-center">
        {/* Background Image with Zoom Effect */}
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/50 to-background z-10" />
           <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            className="w-full h-full grayscale-[30%] contrast-125"
          >
            <img 
              src={assets.hero3} 
              alt="Hall 12 Canteen" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
        
        <div className="relative z-20 container mx-auto px-4 pt-20 flex flex-col items-center md:items-start">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl text-center md:text-left"
          >
             {/* Status Badge */}
             <div className="mb-8 inline-flex">
               {isOpen ? (
                  <div className="flex items-center gap-2 bg-green-500/10 backdrop-blur-md border border-green-500/20 text-green-500 px-4 py-2 rounded-full">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-xs font-black uppercase tracking-widest">Serving Now</span>
                  </div>
               ) : (
                  <div className="flex items-center gap-2 bg-red-500/10 backdrop-blur-md border border-red-500/20 text-red-500 px-4 py-2 rounded-full">
                    <span className="h-2 w-2 rounded-full bg-red-500"></span>
                    <span className="text-xs font-black uppercase tracking-widest">Closed</span>
                  </div>
               )}
             </div>

            <h1 className="font-heading font-black text-6xl md:text-8xl lg:text-9xl mb-4 leading-[0.9] text-foreground tracking-tighter mix-blend-overlay opacity-50 absolute select-none pointer-events-none -top-20 -left-10 hidden md:block">
              DAFFODILL'S
            </h1>

            <h1 className="font-heading font-black text-5xl md:text-7xl lg:text-8xl mb-6 leading-[1.1] text-white drop-shadow-2xl tracking-tight">
              DAFFODILL'S <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-400 to-yellow-400 animate-gradient-x">FOODS</span>
            </h1>
            
            <p className="text-xl md:text-2xl font-bold text-white/80 mb-10 max-w-2xl leading-relaxed uppercase tracking-widest border-l-4 border-primary pl-6">
              FUELING THE <br/> ENGINEERING SOULS
            </p>

            {/* Glass Stats */}
            <div className="grid grid-cols-2 md:flex gap-4 mb-12 w-full md:w-auto">
              <div className="bg-white/5 backdrop-blur-lg p-4 rounded-2xl border border-white/10 flex items-center gap-3 group hover:bg-white/10 transition-colors">
                <div className="bg-primary/20 p-2 rounded-full group-hover:scale-110 transition-transform">
                   <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold block">Open Till</span>
                  <span className="text-sm md:text-base font-bold text-white">Midnight</span>
                </div>
              </div>
              
              <div className="bg-white/5 backdrop-blur-lg p-4 rounded-2xl border border-white/10 flex items-center gap-3 group hover:bg-white/10 transition-colors">
                <div className="bg-primary/20 p-2 rounded-full group-hover:scale-110 transition-transform">
                   <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold block">Delivery</span>
                  <span className="text-sm md:text-base font-bold text-white">6296336890</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <Link href="/menu">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-black text-lg px-8 h-16 rounded-full shadow-[0_0_40px_-10px_rgba(249,115,22,0.5)] hover:shadow-[0_0_60px_-15px_rgba(249,115,22,0.6)] transition-all hover:scale-105 w-full sm:w-auto">
                  <BookOpen className="mr-2 h-5 w-5" /> VIEW MENU
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="bg-transparent border-2 border-white/20 text-white hover:bg-white hover:text-black font-black text-lg px-8 h-16 rounded-full transition-all w-full sm:w-auto backdrop-blur-sm" asChild>
                <a href="https://maps.app.goo.gl/61oVW3TDouptnYjg7" target="_blank" rel="noreferrer">
                  <MapPin className="mr-2 h-5 w-5" /> LOCATE US
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Marquee */}
        <div className="absolute bottom-0 left-0 w-full bg-primary text-primary-foreground py-3 overflow-hidden z-30 rotate-1 scale-105 shadow-2xl">
           <div className="animate-marquee whitespace-nowrap flex gap-12 items-center font-heading font-black text-xl md:text-2xl uppercase tracking-tight">
              <span>Open Late Night</span>
              <span className="h-2 w-2 rounded-full bg-current" />
              <span>Fresh Ingredients</span>
              <span className="h-2 w-2 rounded-full bg-current" />
              <span>Student Friendly Prices</span>
              <span className="h-2 w-2 rounded-full bg-current" />
              <span>Hygienic Kitchen</span>
              <span className="h-2 w-2 rounded-full bg-current" />
              <span>Campus Delivery</span>
              <span className="h-2 w-2 rounded-full bg-current" />
              <span>Open Late Night</span>
              <span className="h-2 w-2 rounded-full bg-current" />
              <span>Fresh Ingredients</span>
              <span className="h-2 w-2 rounded-full bg-current" />
              <span>Student Friendly Prices</span>
           </div>
        </div>
      </section>

      {/* Info Cards Section (Floating) */}
      <section className="relative z-30 -mt-12 container mx-auto px-4 pb-20">
        <div className="grid md:grid-cols-12 gap-6">
          {/* Map Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8"
          >
            <a 
              href="https://maps.app.goo.gl/61oVW3TDouptnYjg7" 
              target="_blank" 
              rel="noreferrer"
              className="group block h-full"
            >
              <Card className="h-full border-none shadow-2xl bg-card/50 backdrop-blur-2xl overflow-hidden hover:shadow-primary/20 transition-all duration-500 ring-1 ring-border/50 rounded-[2rem] group-hover:ring-primary/50">
                <CardContent className="p-0 flex flex-col md:flex-row h-full min-h-[300px]">
                  <div className="relative md:w-1/2 overflow-hidden h-48 md:h-auto">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                    <img 
                      src={assets.mapImage} 
                      alt="Location Map" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                    <div className="absolute bottom-6 left-6 z-20">
                       <span className="bg-white text-black text-xs font-black uppercase px-3 py-1 rounded-full mb-2 inline-block">Navigation</span>
                       <h3 className="text-white font-heading font-bold text-2xl">Hall-12</h3>
                    </div>
                    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md p-2 rounded-full z-20 group-hover:rotate-45 transition-transform">
                      <ArrowRight className="text-white h-6 w-6" />
                    </div>
                  </div>

                  <div className="p-8 md:w-1/2 flex flex-col justify-center bg-gradient-to-br from-card to-secondary/50">
                    <h3 className="text-3xl font-heading font-black mb-4 uppercase leading-none">Find Us <br/> on Campus</h3>
                    <p className="text-muted-foreground mb-8 font-medium">
                      Centrally located. The perfect spot for your breaks.
                    </p>
                    <div className="mt-auto">
                       <span className="text-primary font-black text-sm uppercase tracking-widest border-b-2 border-primary pb-1 inline-block group-hover:pl-2 transition-all">Get Directions</span>
                    </div>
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
            className="md:col-span-4"
          >
            <Card className="h-full border-none shadow-2xl bg-gradient-to-b from-primary to-orange-600 text-white overflow-hidden hover:shadow-primary/40 transition-all duration-500 rounded-[2rem] relative group">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/20 rounded-full blur-3xl group-hover:bg-white/30 transition-colors" />
              
              <CardContent className="h-full flex flex-col items-center justify-center p-8 text-center relative z-10">
                <Zap className="h-8 w-8 mb-4 animate-pulse" />
                <h3 className="text-2xl font-heading font-black mb-6 uppercase tracking-tight">Flash Pay</h3>
                
                <div className="bg-white p-3 rounded-2xl shadow-2xl mb-6 transform group-hover:scale-105 transition-transform duration-300 rotate-3 group-hover:rotate-0">
                  <img src={assets.paymentQr} alt="Scan to Pay" className="w-32 h-32 object-contain" />
                </div>
                
                <p className="text-white/80 font-bold text-sm tracking-wide">UPI Accepted Here</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Famous Items Section - Bento Grid Style */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
             <div>
                <span className="text-primary font-black uppercase tracking-widest text-xs mb-2 block">Trending Now</span>
                <h2 className="text-5xl md:text-7xl font-heading font-black text-foreground uppercase tracking-tighter">
                  Campus <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">Favorites</span>
                </h2>
             </div>
             <Link href="/menu">
                <Button variant="secondary" className="rounded-full px-8 h-12 font-bold hover:bg-primary hover:text-white transition-all">
                   See All Dishes
                </Button>
             </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {famousItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="group relative h-[450px] rounded-[2rem] overflow-hidden cursor-pointer">
                   <img 
                      src={item.image} 
                      alt={item.name} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-90 group-hover:brightness-100"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                   
                   <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-white font-bold text-xs">{item.rating}</span>
                   </div>

                   <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="flex justify-between items-end mb-2">
                         <h3 className="text-2xl font-heading font-bold text-white leading-tight max-w-[70%]">{item.name}</h3>
                         <span className="text-2xl font-black text-primary">₹{item.price}</span>
                      </div>
                      <p className="text-white/70 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{item.description}</p>
                      <Link href="/menu">
                         <Button className="w-full rounded-xl bg-white text-black hover:bg-primary hover:text-white font-bold border-none">
                            View Menu
                         </Button>
                      </Link>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
