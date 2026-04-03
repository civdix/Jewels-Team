import NavBar from "@/components/layout/bars/navbar/navbar";
import JewelryNavigation from "@/components/home/navigation-menu/navigation-menu";
import Footer from "@/components/layout/footer/footer";
import VirtualTryOn from "@/components/category/traditional/virtual-tryon";

export const metadata = {
  title: "Virtual Try On Studio",
  description:
    "Upload your photo and preview jewelry styles instantly with AI-powered virtual try-on.",
};

export default function VirtualTryOnPage() {
  return (
    <div className="bg-dutch min-h-screen">
      <header className="sticky top-0 left-0 z-50 bg-white">
        <NavBar />
        <JewelryNavigation />
      </header>

      <VirtualTryOn
        heading="Virtual Try On Studio"
        details="Upload your photo, choose a jewelry design, and create a realistic preview instantly. You can also add a custom prompt for style direction."
      />

      <Footer />
    </div>
  );
}
