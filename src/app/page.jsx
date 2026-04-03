import CarouselImages from "@/components/home/home-carousel";
//import HomeCategories from "@/components/feed/home-categories";
import Image from "next/image";
import Banner from "@/public/images/home/coupon-code.webp";
import BestSeller from "@/components/home/featured-collection/best-seller";
import HimHer from "@/components/home/shopping-theme/him-her";
import Storytelling from "@/components/home/storytelling/storytelling";
import Footer from "@/components/layout/footer/footer";
import CloserLook from "@/components/home/featured-videos/closer-look";
import AnnouncementBar from "@/components/layout/bars/announcement-bar/announcement-bar";
import NavBar from "@/components/layout/bars/navbar/navbar";
import Whybuyfromus from "@/components/home/whybuyfromus/whybuyfromus";
import JewelryNavigation from "@/components/home/navigation-menu/navigation-menu";
import JewelryCategoryToggle from "@/components/home/navigation-menu/category-toggle";
import Features from "@/components/category/traditional/features";
import VirtualTryOn from "@/components/category/traditional/virtual-tryon";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-dutch">
      <header className="sticky top-0 left-0 z-50 bg-white">
        {/* <AnnouncementBar /> */}
        <NavBar />
        <JewelryNavigation />
      </header>
      <JewelryCategoryToggle />
      {/* <Features /> */}
      {/* <CarouselImages /> */}

      {/* render categories below the coupon/banner */}
      {/* <BestSeller /> */}
      {/* <Whybuyfromus /> */}
      {/* <div className="w-full aspect-[3.09] relative my-4 py-4 mb-0">
        <Image src={Banner} alt="Explore" fill className="object-cover" />
      </div> */}
      {/* <Storytelling /> */}
      {/* <CloserLook /> */}
      <div className="px-4 md:px-8 pt-6 flex justify-center">
        <Link
          href="/virtual-try-on"
          className="inline-flex items-center rounded-full bg-black text-white px-6 py-3 text-sm md:text-base hover:bg-gray-800 transition-colors"
        >
          Open Dedicated Virtual Try On Page
        </Link>
      </div>
      <VirtualTryOn
        heading="Virtual Try On"
        details="Try your favorite designs on your own photo in a few clicks."
      />
      <Footer />
    </div>
  );
}
