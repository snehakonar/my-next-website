import Image from "next/image";
import { Metadata } from "next";
import OurWorksSectioncard from "@/components/shared/OurWorksSectioncard";
import OurWorksHeroClient from "@/components/shared/OurWorksHeroClient";
import LazyOurWorksDisplay from "./_components/LazyOurWorksDisplay"; // We will create this next

export const metadata: Metadata = {
  title: "Our Works | Lawango", 
};

export const fetchCache = "force-no-store";
export const revalidate = 0;

function formatDate(dateString: string) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}

function getStrapiImages(item: any) {
  let imageUrls = ["/assets/Labandhar_logo.png"]; 
  if (item?.image) {
    if (Array.isArray(item.image) && item.image.length > 0) {
      imageUrls = item.image.map((img: any) => `https://cms.lawango.org${img.url}`);
    } else if (item.image.url) {
      imageUrls = [`https://cms.lawango.org${item.image.url}`];
    }
  }
  return imageUrls;
}

export default async function OurWorksPage() {
  let ourWorks: any[] = [];

  try {
    // Fetch ONLY the first 7 works
    const res = await fetch(
      "https://cms.lawango.org/api/our-works?populate=image&sort=id:desc&pagination[limit]=7",
      { cache: "no-store" }
    );
    const json = await res.json();
    if (json?.data && Array.isArray(json.data)) {
      ourWorks = json.data;
    }
  } catch (error) {
    console.error("Error fetching our works data from Strapi:", error);
  }

  const latestWork = ourWorks[0];
  const heroImages = latestWork ? getStrapiImages(latestWork) : [];

  return (
    <main className="py-20 w-full min-h-screen bg-[#f8f9fa]">
      <section className="py-16 pt-8">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          
          <div className="text-center max-w-[580px] mx-auto">
            <div className="w-full flex justify-center items-center gap-2">
              <Image
                src={"/assets/Labandhar_logo.png"}
                width={32}
                height={32}
                alt="logo"
              />
              <p className="text-[32px] text-[#2A3E62] font-bold">Our Works</p>
            </div>
            <span className="block mt-4 text-[16px] text-gray-600 leading-relaxed">
              See the impact we are making in the community. Explore our past projects below to find detailed descriptions of the lives we've touched and the progress we've made.
            </span>
          </div>

          {/* Animated Hero Banner */}
          {latestWork && (
            <OurWorksHeroClient 
              id={latestWork.slug || latestWork.documentId || latestWork.id}
              title={latestWork.title}
              date={formatDate(latestWork.workDate || latestWork.publishedAt)}
              images={heroImages}
            />
          )}

          {/* The 3-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {ourWorks.length > 1 && ourWorks.slice(1).map((work) => (
              <OurWorksSectioncard
                key={work.documentId || work.id}
                id={work.slug || work.documentId || work.id}
                images={getStrapiImages(work)}
                title={work.title}
                description={work.description}
                dateCreated={work.workDate || work.publishedAt}
              />
            ))}

            {/* Lazy Load Component */}
            <LazyOurWorksDisplay />
          </div>

          {ourWorks.length === 0 && (
            <div className="w-full text-center py-20 text-gray-500 text-xl">
              No past projects found at this time.
            </div>
          )}

        </div>
      </section>
    </main>
  );
}