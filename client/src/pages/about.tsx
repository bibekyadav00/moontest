import { assets } from "@/lib/assets";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { motion } from "framer-motion";
import Autoplay from "embla-carousel-autoplay";

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-20 container mx-auto px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Our Story</span>
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 text-foreground">About Us</h1>
          <div className="h-1 w-24 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Carousel */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-20"
        >
          <Carousel 
            className="w-full max-w-4xl mx-auto"
            plugins={[
              Autoplay({
                delay: 4000,
              }),
            ]}
          >
            <CarouselContent>
              {[assets.hero1, assets.hero2, assets.hero4].map((img, index) => (
                <CarouselItem key={index}>
                  <div className="p-2">
                    <Card className="border-none shadow-2xl overflow-hidden rounded-3xl ring-1 ring-border/50">
                      <CardContent className="flex aspect-video items-center justify-center p-0 relative">
                        <div className="absolute inset-0 bg-black/10 z-10" />
                        <img 
                          src={img} 
                          alt={`Canteen view ${index + 1}`} 
                          className="w-full h-full object-cover"
                        />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-6 bg-background/80 backdrop-blur-md border-none shadow-lg hover:bg-background" />
            <CarouselNext className="right-6 bg-background/80 backdrop-blur-md border-none shadow-lg hover:bg-background" />
          </Carousel>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg dark:prose-invert"
          >
            <h3 className="text-2xl font-heading font-bold mb-4 text-foreground">A New Chapter in Dining</h3>
            <p className="text-lg leading-relaxed text-muted-foreground mb-6">
              <span className="font-bold text-primary">Hall-12 Canteen</span> has been newly inaugurated with a refreshed commitment to delivering 
              high-quality, hygienic, and reliable food services for students and staff.
            </p>
            <div className="pl-6 border-l-4 border-primary/30">
              <p className="text-muted-foreground italic">
                Operated by <span className="font-semibold text-foreground not-italic">Daffodill’s Foods</span>, a trusted vendor with extensive experience 
                serving renowned institutions like <span className="font-semibold text-foreground not-italic">IIT Dhanbad</span> and <span className="font-semibold text-foreground not-italic">NIT Durgapur</span>.
              </p>
            </div>
          </motion.div>

          {/* QR Code */}
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="flex flex-col items-center justify-center bg-secondary/30 p-8 rounded-3xl border border-border/50"
          >
            <h3 className="text-2xl font-heading font-bold mb-6 text-center">Scan & Pay</h3>
            <div className="bg-white p-4 rounded-2xl shadow-xl transform rotate-2 hover:rotate-0 transition-transform duration-300">
               <img src={assets.paymentQr} alt="Payment QR Code" className="w-64 h-auto rounded-lg" />
               <div className="mt-4 flex justify-center">
                 <span className="bg-black text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">UPI Accepted</span>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
