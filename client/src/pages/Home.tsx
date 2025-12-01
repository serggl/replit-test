import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { MenuSection } from "@/components/sections/Menu";
import { ReservationSection } from "@/components/sections/Reservation";
import { AboutGallery } from "@/components/sections/AboutGallery";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/ui/cart-drawer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <MenuSection />
      <AboutGallery />
      <ReservationSection />
      <Footer />
      <CartDrawer />
    </div>
  );
}
