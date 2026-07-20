import Image from "next/image";
import NewsCardType1 from "@/components/shared/NewsCardType1";
import NewsroomHeroClient from "@/components/shared/NewsroomHeroClient";
import { Metadata } from "next";
import LazyNewsDisplay from "./_components/LazyNewsDisplay";

export const metadata: Metadata = {
  title: "Upcoming Events | Lawango", 
};

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

function formatDate(dateString: string) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric"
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

export default async function NewsroomPage() {
  let items: any[] = []; 

  try {
    const res = await fetch(
      `https://cms.lawango.org/api/upcoming-events?populate=*&sort=id:desc&t=${Date.now()}`,
      { cache: "no-store" }
    );
    const json = await res.json();
    items = json?.data || [];
  } catch (error) {
    console.error("Error fetching events:", error);
  }

  const heroEvent = items[0];
  const heroImages = heroEvent ? getStrapiImages(heroEvent) : [];

  return (
    <div>
      <section className="py-16 bg-[#f8f9fa]">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <div className="text-center max-w-[580px] mx-auto mb-10">
             <h2 className="text-[32px] text-[#2A3E62] font-bold">Upcoming Events</h2>
          </div>

          {heroEvent && (
            <NewsroomHeroClient 
              // FORCE SLUG FIRST
              id={heroEvent.slug || heroEvent.documentId || heroEvent.id}
              title={heroEvent.title}
              date={formatDate(heroEvent.eventDate || heroEvent.publishedAt)}
              images={heroImages}
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {items.slice(1).map((item) => (
              <NewsCardType1
                key={item.documentId || item.id}
                // FORCE SLUG FIRST
                id={item.slug || item.documentId || item.id}
                images={getStrapiImages(item)}
                title={item.title}
                description={item.description}
                dateCreated={item.eventDate || item.publishedAt}
              />
            ))}
            <LazyNewsDisplay />
          </div>
        </div>
      </section>
    </div>
  );
}