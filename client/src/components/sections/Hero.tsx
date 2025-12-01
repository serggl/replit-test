import heroBg from '@assets/generated_images/warm_artisanal_coffee_shop_hero_image.png';
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Coffee Shop Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 md:bg-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 text-center md:text-left">
        <div className="max-w-3xl mx-auto md:mx-0">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block py-1 px-3 rounded-full bg-accent/90 text-accent-foreground text-sm font-semibold mb-6 backdrop-blur-sm"
          >
            Welcome to Arusha Coffee House
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight"
          >
            Experience the Soul <br/> of Tanzanian Coffee
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-white/90 mb-8 max-w-lg font-light leading-relaxed"
          >
            Artisanal brews, locally sourced beans, and a warm atmosphere nestled in the heart of Arusha.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white text-lg px-8 h-14 rounded-full transition-transform hover:scale-105 shadow-lg shadow-primary/20"
              onClick={() => scrollTo('menu')}
            >
              Order Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 border-white/40 text-white hover:bg-white/20 hover:border-white backdrop-blur-sm text-lg px-8 h-14 rounded-full transition-transform hover:scale-105"
              onClick={() => scrollTo('reservations')}
            >
              Book a Table
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => scrollTo('menu')}
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-white/30 overflow-hidden">
          <div className="w-full h-1/2 bg-white animate-slide-down" />
        </div>
      </motion.div>
    </section>
  );
}
