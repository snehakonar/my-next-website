import Image from "next/image";
import type { Metadata } from "next";
import NewsHeroSlider from "@/components/shared/NewsHeroSlider";
import NewsCardType1 from "@/components/shared/NewsCardType1";
import Link from "next/link";

type Props = {
  params: { id: string };
};

// Helper function to format the date
function formatDate(dateString: string) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

// Helper function to extract Strapi images (Updated to be v4 and v5 safe!)
function getStrapiImages(rawItem: any) {
  let imageUrls = ["/assets/Labandhar_logo.png"];
  
  // Safely extract data whether it's wrapped in 'attributes' or not
  const item = rawItem?.attributes || rawItem;
  const imageObj = item?.image?.data || item?.image;

  if (imageObj) {
    if (Array.isArray(imageObj) && imageObj.length > 0) {
      imageUrls = imageObj.map((img: any) => {
        const url = img?.attributes?.url || img?.url;
        return `https://cms.lawango.org${url}`;
      });
    } else if (imageObj?.attributes?.url || imageObj?.url) {
      const url = imageObj?.attributes?.url || imageObj?.url;
      imageUrls = [`https://cms.lawango.org${url}`];
    }
  }
  return imageUrls;
}

// Fetch single item for Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    // ADDED: &populate=image so the image is fetched
    // Inside your fetch calls in [id]/page.tsx, use this URL:
const res = await fetch(
  `https://cms.lawango.org/api/upcoming-events?filters[$or][0][slug][$eq]=${params.id}&filters[$or][1][documentId][$eq]=${params.id}&populate=*`,
  { cache: "no-store" }
);
    const json = await res.json();
    const rawItem = json?.data?.[0]; 
    const itemData = rawItem?.attributes || rawItem; // Safely extract
    
    return {
      title: itemData ? `${itemData.title} | LAWA Events` : "Event Not Found | LAWA",
    };
  } catch (error) {
    return { title: "Upcoming Events | LAWA" };
  }
}

export const fetchCache = "force-no-store";
export const revalidate = 0;

export default async function NewsPage({ params }: Props) {
  let rawItem: any = null;
  let relatedItems: any[] = [];

  try {
    // 1. Fetch the specific event from Strapi
    const res = await fetch(
      `https://cms.lawango.org/api/upcoming-events?filters[$or][0][documentId][$eq]=${params.id}&filters[$or][1][id][$eq]=${params.id}&populate=*`,
      { cache: "no-store" }
    );
    const json = await res.json();
    rawItem = json?.data?.[0];

    // 2. Fetch recent related items (excluding the current one)
    const relatedRes = await fetch(
      `https://cms.lawango.org/api/upcoming-events?populate=*&sort=id:desc&pagination[limit]=5`,
      { cache: "no-store" }
    );
    const relatedJson = await relatedRes.json();
    if (relatedJson?.data) {
      relatedItems = relatedJson.data.filter(
        (cur: any) => cur.documentId !== params.id && cur.id?.toString() !== params.id
      ).slice(0, 4); 
    }
  } catch (error) {
    console.error("Error fetching event details:", error);
  }

  if (!rawItem) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold">Event not found</h1>
        <Link href="/upcoming-events" className="text-[#2e7d32] underline mt-4 inline-block">
          Return to Events
        </Link>
      </div>
    );
  }

  // Safely extract attributes for rendering
  const itemData = rawItem?.attributes || rawItem;
  const images = getStrapiImages(rawItem);
  const eventCategory = itemData.category?.data?.attributes?.name || itemData.category?.name || "Upcoming Event"; 

  return (
    <div>
      <section className="py-12 pt-8">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <div className="text-center md:w-[650px] mx-auto">
            <div className="w-full flex justify-center items-center gap-2">
              <Image
                src={"/assets/Labandhar_logo.png"}
                width={28}
                height={28}
                alt="logo"
                className="size-6"
              />
              <p className="text-[20px] md:text-[32px] text-[#2A3E62] font-bold">
                Upcoming Events
              </p>
            </div>
            <span className="block mt-2 text-[24px] md:text-[32px] font-semibold">
              {itemData.title}
            </span>
          </div>

          {/* HERO SECTION */}
          <div className="mt-10 w-full aspect-[3/2] relative rounded-xl overflow-hidden shadow-lg bg-black">
             <NewsHeroSlider 
               images={images} 
               eventDate={itemData.eventDate || itemData.publishedAt} 
             />
          </div>

          <div className="flex max-md:flex-col max-md:gap-4 justify-between items-center py-8 border-b border-gray-200">
            <div className="space-x-3">
              <span className="w-[110px] text-sm text-[#F5F5F7] rounded-full px-5 py-1 bg-[#2A3E62]">
                {eventCategory}
              </span>
              <span className="text-gray-600 font-medium">
                {/* Explicitly pulls eventDate from CMS */}
                {formatDate(itemData.eventDate || itemData.publishedAt)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* DESCRIPTION SECTION - Mobile Margin Added Here */}
      <section className="pb-16 pt-6 md:pt-0">
        <div
          // CHANGED: Added w-[90%] mx-auto for mobile side margins!
          className="w-[90%] mx-auto md:w-container md:px-3 space-y-7 text-gray-800 leading-relaxed whitespace-pre-wrap"
          dangerouslySetInnerHTML={{ __html: itemData.body || itemData.description || "No detailed description provided." }}
        ></div>
      </section>

      {relatedItems.length > 0 && (
        <section className="py-16 bg-[#f8f9fa]">
          <div className="md:w-container md:mx-auto px-3 max-w-screen">
            <h1 className="capitalize text-[32px] font-bold text-[#2A3E62]">
              Explore Latest Events
            </h1>

            <div className="grid grid-cols-2 max-md:grid-cols-1 gap-8 md:gap-12 mt-10">
              {relatedItems.map((related) => {
                const relatedData = related?.attributes || related;
                return (
                  <NewsCardType1
                    key={related.documentId || related.id}
                    id={related.documentId || related.id}
                    images={getStrapiImages(related)}
                    title={relatedData.title}
                    description={relatedData.description}
                    dateCreated={relatedData.eventDate || relatedData.publishedAt}
                  />
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}