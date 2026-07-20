import HeroSection from "./_sections/Hero";
import BrochureSection from "./_sections/BrochureSection";
import NewsRoomSection from "./_sections/NewsRoomSection";
import OurWorksSection from "./_sections/OurWorksSection";
import CollaborationCTA from "./_sections/CollaborationCTA";
import ContactSection from "./_sections/ContactSection";

async function getHomepage() {
  try {
    const res = await fetch(
      "https://cms.sevenverse.in/api/homepage?populate=*",
      {
        next: { revalidate: 60 },
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch homepage data");
    }

    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error("Strapi fetch error:", error);
    return null;
  }
}

export default async function Home() {
  const homepage = await getHomepage();

  const title = homepage?.title || "Welcome";
  const subtitle = homepage?.subtitle || "";
  const desc =
    homepage?.aboutText?.[0]?.children?.[0]?.text || "";

  const heroImages =
    homepage?.heroImage?.map(
      (img: any) => `https://cms.sevenverse.in${img.url}`
    ) || [];

  return (
    <div>
      <HeroSection/>

      <BrochureSection />
      <NewsRoomSection />
      <OurWorksSection />
      <CollaborationCTA />
      <ContactSection />
    </div>
  );
}