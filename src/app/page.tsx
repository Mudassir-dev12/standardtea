import SmoothScrollAndCursor from "@/components/SmoothScrollAndCursor";
import IntroLoader from "@/components/IntroLoader";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CurvedMarquee from "@/components/CurvedMarquee";
import Collections from "@/components/Collections";
import ProductCarousel from "@/components/ProductCarousel";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import PromoMarquee from "@/components/PromoMarquee";
import VideoStories from "@/components/VideoStories";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import QuickViewModal from "@/components/QuickViewModal";
import SearchModal from "@/components/SearchModal";

export default function HomePage() {
  return (
    <>
      <SmoothScrollAndCursor />
      <IntroLoader />
      <Header />

      <main className="flex-1">
        <Hero />
        <CurvedMarquee />
        <Collections />
        <ProductCarousel />
        <TrustBar />
        <About />
        <PromoMarquee />
        <VideoStories />
      </main>

      <Footer />

      {/* Global Overlays */}
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
    </>
  );
}
