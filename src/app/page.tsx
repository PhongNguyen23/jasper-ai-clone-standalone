import { HeroSection } from "@/components/HeroSection";
import { MarqueeSection } from "@/components/MarqueeSection";
import { ProductShowcaseSection } from "@/components/ProductShowcaseSection";
import { PlatformSection } from "@/components/PlatformSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { TabsSection } from "@/components/TabsSection";
import { CustomerSuccessSection } from "@/components/CustomerSuccessSection";
import { StoriesSection } from "@/components/StoriesSection";
import { FooterSection } from "@/components/FooterSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <MarqueeSection />
      <ProductShowcaseSection />
      <PlatformSection />
      <TabsSection />
      <SolutionsSection />
      <CustomerSuccessSection />
      <StoriesSection />
      <FooterSection />
    </main>
  );
}
