import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuItems } from "@/data/menu";
import { useCart } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export function MenuSection() {
  const [category, setCategory] = useState("all");
  const { addItem } = useCart();

  const categories = [
    { id: "all", label: "All" },
    { id: "coffee", label: "Coffee" },
    { id: "tea", label: "Tea" },
    { id: "dessert", label: "Desserts" },
    { id: "snack", label: "Snacks" },
  ];

  const filteredItems = category === "all" 
    ? menuItems 
    : menuItems.filter(item => item.category === category);

  const handleAddToCart = (item: typeof menuItems[0]) => {
    addItem(item);
    toast({
      title: "Added to Cart",
      description: `${item.name} has been added to your order.`,
    });
  };

  return (
    <section id="menu" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-accent font-medium tracking-wider uppercase text-sm mb-2 block">Our Menu</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">Crafted with Passion</h2>
          <p className="text-muted-foreground text-lg">
            Explore our selection of premium coffees, fine teas, and artisanal treats made fresh daily.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full mb-12 flex justify-center" onValueChange={setCategory}>
          <TabsList className="bg-muted/50 p-1 rounded-full h-auto inline-flex flex-wrap justify-center gap-1">
            {categories.map((cat) => (
              <TabsTrigger 
                key={cat.id} 
                value={cat.id}
                className="rounded-full px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-300 text-base"
              >
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group border border-border/50"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-heading font-bold text-xl text-foreground">{item.name}</h3>
                    <span className="font-bold text-primary text-lg">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-2 h-10">
                    {item.description}
                  </p>
                  
                  <Button 
                    className="w-full rounded-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    onClick={() => handleAddToCart(item)}
                  >
                    <Plus className="w-4 h-4 mr-2" /> Add to Order
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
