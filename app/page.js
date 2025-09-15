import AddressSection from "@/Components/Address-section/address";
import HelpSection from "@/Components/HelpSection/HelpSection";
import HeroSection from "@/Components/Hero-section/hero";
import ImageGallery from "@/Components/ImageGallery/imageGallery";
import Marquee from "@/Components/Marque-section/marqueue";
import Products from "@/Components/Products/product";
import Story from "@/Components/Story/story";
import Image from "next/image";

export default function Home() {
  return (
   <div className="w-[100%] m-auto">
    <HeroSection></HeroSection>
    <Products></Products>
    <AddressSection></AddressSection>
    <Marquee></Marquee>
    <Story></Story>
    <HelpSection></HelpSection>
    <ImageGallery></ImageGallery>
   </div>
  );
}
