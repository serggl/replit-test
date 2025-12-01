import aboutImg from '@assets/generated_images/cozy_coffee_shop_corner.png';
import gallery1 from '@assets/generated_images/barista_pouring_coffee.png';
import gallery2 from '@assets/generated_images/latte_art_coffee_close_up.png';
import gallery3 from '@assets/generated_images/fresh_croissant.png';
import { Button } from "@/components/ui/button";

export function AboutGallery() {
  return (
    <>
      {/* About Section */}
      <section id="about" className="py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img src={aboutImg} alt="Our Coffee Shop" className="w-full object-cover h-[500px]" />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-full -z-10 opacity-50 blur-2xl" />
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-secondary rounded-full -z-10 opacity-30 blur-3xl" />
            </div>
            
            <div className="lg:w-1/2">
              <span className="text-accent font-medium tracking-wider uppercase text-sm mb-2 block">Our Story</span>
              <h2 className="text-4xl font-heading font-bold text-primary mb-6">From Crop to Cup</h2>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p>
                  Arusha Coffee House began with a simple mission: to showcase the incredible quality of Tanzanian coffee right where it's grown. 
                  Located at the foothills of Mount Meru, we work directly with local farmers to source the finest beans.
                </p>
                <p>
                  Every cup tells a story of the soil, the altitude, and the dedicated hands that nurtured the coffee cherries. 
                  We roast in small batches to bring out the unique flavor profiles of each harvest.
                </p>
                <p>
                  More than just coffee, we believe in community. Our space is designed to be a warm gathering place where ideas flow as freely as the brew.
                </p>
              </div>
              <div className="mt-8">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white transition-colors">
                  Read More About Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-accent font-medium tracking-wider uppercase text-sm mb-2 block">Atmosphere</span>
            <h2 className="text-4xl font-heading font-bold text-primary">A Glimpse Inside</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            <div className="md:col-span-2 row-span-2 rounded-2xl overflow-hidden relative group">
              <img src={gallery1} alt="Barista Pouring" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
            </div>
            <div className="rounded-2xl overflow-hidden relative group">
              <img src={gallery2} alt="Latte Art" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
            </div>
            <div className="rounded-2xl overflow-hidden relative group">
              <img src={gallery3} alt="Pastries" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
