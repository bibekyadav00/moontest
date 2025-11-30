import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { assets } from "@/lib/assets";
import { MapPin, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const famousItems = [
  {
    id: 59,
    name: "Mutton Biryani",
    price: 140,
    image: assets.food.muttonBiryani,
    description: "Rich, aromatic rice with tender mutton pieces.",
  },
  {
    id: 23,
    name: "Mutton Curry",
    price: 150,
    image: assets.food.muttonCurry,
    description: "Spicy, slow-cooked mutton curry.",
  },
  {
    id: 25,
    name: "Chicken Biryani",
    price: 80,
    image: assets.food.chickenBiryani,
    description: "Classic chicken biryani with fragrant spices.",
  },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[500px] w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={assets.hero3} 
            alt="Hall 12 Canteen" 
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <div className="relative z-20 container mx-auto px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-heading font-extrabold text-4xl md:text-6xl mb-4 drop-shadow-xl">
              HALL-12 CANTEEN
            </h1>
            <p className="text-lg md:text-2xl font-light tracking-wide text-white/90 mb-8 drop-shadow-md">
              @DAFFODILL'S FOODS
            </p>
            <div className="inline-block border-t border-b border-primary/60 py-2 mb-8">
              <p className="text-xl md:text-3xl font-heading font-bold text-primary drop-shadow-sm">
                FUELING THE ENGINEERING SOULS
              </p>
            </div>
            <div className="flex justify-center">
              <Link href="/menu">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-black font-bold text-lg px-8 h-12 rounded-full shadow-lg hover:shadow-primary/50 transition-all hover:scale-105">
                  Order Now
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Location Card */}
      <section className="py-16 bg-background container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <a 
            href="https://maps.app.goo.gl/61oVW3TDouptnYjg7" 
            target="_blank" 
            rel="noreferrer"
            className="group"
          >
            <Card className="border-primary/20 overflow-hidden hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
              <CardContent className="p-0 flex flex-col md:flex-row">
                <div className="bg-primary/10 p-8 flex items-center justify-center md:w-1/3 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="h-12 w-12 text-primary mb-2" />
                </div>
                <div className="p-8 md:w-2/3 flex flex-col justify-center">
                  <h3 className="text-2xl font-heading font-bold mb-2 flex items-center gap-2">
                    Visit Us
                    <ArrowRight className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </h3>
                  <p className="text-muted-foreground">
                    Located at Hall-12, NIT Durgapur. 
                    Click to view on Google Maps.
                  </p>
                </div>
              </CardContent>
            </Card>
          </a>
        </motion.div>
      </section>

      {/* Famous Items Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold text-center mb-12"
          >
            Our <span className="text-primary">Famous</span> Picks
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {famousItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden h-full border-none shadow-md hover:shadow-xl transition-all hover:-translate-y-1 duration-300 bg-card">
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-primary text-black font-bold px-3 py-1 rounded-full text-sm shadow-lg">
                      ₹{item.price}
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="font-heading text-xl">{item.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 text-sm">{item.description}</p>
                    <Link href="/menu">
                      <Button variant="outline" className="w-full group border-primary/30 hover:bg-primary/10 hover:border-primary text-primary">
                        View Full Menu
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
