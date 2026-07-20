import Image from "next/image";
import type { Metadata } from "next";
import OurWorksHeroSlider from "@/components/shared/OurWorksHeroSlider";
import OurWorksSectioncard from "@/components/shared/OurWorksSectioncard";
import Link from "next/link";

type Props = {
  params: { id: string };
};

function formatDate(dateString: string) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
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

// Fetch single item for Metadata SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const res = await fetch(
  `https://cms.lawango.org/api/our-works?filters[$or][0][slug][$eq]=${params.id}&filters[$or][1][documentId][$eq]=${params.id}&populate=*`,
  { cache: "no-store" }
);
    const json = await res.json();
    const item = json?.data?.[0]; 
    
    return {
      title: item ? `${item.title} | LAWA Works` : "Project Not Found | LAWA",
    };
  } catch (error) {
    return { title: "Our Works | LAWA" };
  }
}

export const fetchCache = "force-no-store";
export const revalidate = 0;

export default async function WorkDetailsPage({ params }: Props) {
  let item: any = null;
  let relatedItems: any[] = [];

  try {
    // 1. Fetch the specific project from Strapi
    const res = await fetch(
      `https://cms.lawango.org/api/our-works?filters[$or][0][documentId][$eq]=${params.id}&filters[$or][1][id][$eq]=${params.id}&populate=*`,
      { cache: "no-store" }
    );
    const json = await res.json();
    item = json?.data?.[0];

    // 2. Fetch recent related projects (excluding the current one)
    const relatedRes = await fetch(
      `https://cms.lawango.org/api/our-works?populate=image&sort=id:desc&pagination[limit]=5`,
      { cache: "no-store" }
    );
    const relatedJson = await relatedRes.json();
    if (relatedJson?.data) {
      relatedItems = relatedJson.data.filter(
        (cur: any) => cur.documentId !== params.id && cur.id.toString() !== params.id
      ).slice(0, 4); 
    }
  } catch (error) {
    console.error("Error fetching project details:", error);
  }

  if (!item) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-800">Project not found</h1>
        <Link href="/our-works" className="text-[#2e7d32] font-semibold hover:underline mt-4 inline-block">
          Return to Our Works
        </Link>
      </div>
    );
  }

  const images = getStrapiImages(item);
  const workCategory = item.category?.name || "Community Project"; 

  return (
    <div className="bg-white min-h-screen">
      <section className="py-12 pt-8">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          
          {/* Header Title */}
          <div className="text-center md:w-[750px] mx-auto">
            <div className="w-full flex justify-center items-center gap-2">
              <Image
                src={"/assets/Labandhar_logo.png"}
                width={28}
                height={28}
                alt="logo"
                className="size-6"
              />
              <p className="text-[20px] md:text-[32px] text-[#2A3E62] font-bold">
                Our Works
              </p>
            </div>
            <h1 className="block mt-4 text-[28px] md:text-[40px] font-bold text-gray-900 leading-tight">
              {item.title}
            </h1>
          </div>

          {/* Hero Slider */}
          <div className="mt-10 w-full aspect-[3/2] relative rounded-xl overflow-hidden shadow-lg">
             <OurWorksHeroSlider 
               images={images} 
               workDate={item.workDate || item.publishedAt} 
             />
          </div>

          {/* Meta Info Bar */}
          <div className="flex max-md:flex-col max-md:gap-4 justify-between items-center py-6 mt-28 md:mt-6 border-b border-gray-200">
            <div className="space-x-3">
              <span className="text-sm text-white rounded-full px-5 py-1.5 bg-[#2A3E62] font-medium shadow-sm">
                {workCategory}
              </span>
              <span className="text-gray-600 font-medium">
                {formatDate(item.workDate || item.publishedAt)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Rich Text Body Content */}
      <section className="pb-16">
        <div
          className="md:w-container md:mx-auto px-3 max-w-screen space-y-7 text-gray-800 leading-relaxed whitespace-pre-wrap"
          dangerouslySetInnerHTML={{ __html: item.body || item.content || item.description || "<p>No detailed description provided for this project.</p>" }}
        ></div>
      </section>

      {/* Related Projects Grid */}
      {relatedItems.length > 0 && (
        <section className="py-16 bg-[#f8f9fa] border-t border-gray-200">
          <div className="md:w-container md:mx-auto px-3 max-w-screen">
            <h2 className="capitalize text-[32px] font-bold text-[#2A3E62]">
              Explore More Projects
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
              {relatedItems.map((related) => (
                <OurWorksSectioncard
                  key={related.documentId || related.id}
                  id={related.documentId || related.id}
                  images={getStrapiImages(related)}
                  title={related.title}
                  description={related.description}
                  dateCreated={related.workDate || related.publishedAt}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}