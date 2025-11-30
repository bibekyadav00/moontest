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
    <div className="min-h-screen pt-24 pb-16 container mx-auto px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">About Us</h1>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Carousel */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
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
                  <div className="p-1">
                    <Card className="border-none shadow-xl overflow-hidden">
                      <CardContent className="flex aspect-video items-center justify-center p-0">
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
            <CarouselPrevious className="left-4 bg-background/50 backdrop-blur-sm border-none" />
            <CarouselNext className="right-4 bg-background/50 backdrop-blur-sm border-none" />
          </Carousel>
        </motion.div>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="prose prose-lg dark:prose-invert mx-auto text-center max-w-3xl"
        >
          <p className="text-xl leading-relaxed mb-8">
            <span className="font-bold text-primary">Hall-12 Canteen</span> has been newly inaugurated with a refreshed commitment to delivering 
            high-quality, hygienic, and reliable food services for students and staff.
          </p>
          <p className="text-muted-foreground">
            The canteen is operated by <span className="font-semibold text-foreground">Daffodill’s Foods</span>, a trusted vendor with extensive experience 
            serving renowned institutions like <span className="font-semibold text-foreground">IIT Dhanbad</span> and <span className="font-semibold text-foreground">NIT Durgapur</span>, 
            including its Guest House.
          </p>
        </motion.div>

        {/* QR Code */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-16 flex flex-col items-center"
        >
          <h3 className="text-2xl font-heading font-bold mb-8 text-center">Payment Options</h3>
          <Card className="w-64 border-2 border-primary/20 bg-white">
             <CardContent className="p-4">
                <img src={assets.paymentQr} alt="Payment QR Code" className="w-full h-auto" />
                <p className="text-center mt-2 text-sm font-bold text-black">Scan to Pay</p>
             </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
