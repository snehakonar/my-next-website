import GetInTouchSection from "@/components/shared/GetInTouchSection";
import HotDealsCard from "@/components/shared/HotDealsCard";
import { directusClient } from "@/lib/utils";
import { readItems } from "@directus/sdk";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Hot Deals | SEVEN VERSE",
};

export const fetchCache = "force-no-store";
export const revalidate = 0;

export default async function HotDealsPage() {
  // Fetch data including nested fields
  let hotDeals = await directusClient.request(
    readItems("hotdeals", { fields: ["*.*.*"] })
  );

  const hotDealsCategories = await directusClient.request(
    readItems("hotdeals_categories", { fields: ["*"] })
  );

  // Process the data
  hotDeals = hotDeals.map((deal) => {
    const category = hotDealsCategories.find((c) => c.id === deal.category?.key);

    // --- FIX START ---
    // Check if thumbnail is an object (due to *.*.*) and extract just the ID
    // If your field in Directus is named 'image' instead of 'thumbnail', change this line to use deal.image
    const thumbnailImage = 
      deal.thumbnail && typeof deal.thumbnail === "object"
        ? deal.thumbnail.id
        : deal.thumbnail;
    // --- FIX END ---

    return {
      ...deal,
      thumbnail: thumbnailImage, // Overwrite the object with just the ID string
      category: {
        ...deal.category,
        name: category ? category.name : "",
      },
    };
  });

  return (
    <div>
      <section className="py-16 pt-8">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <div className="flex max-md:flex-col max-md:gap-6">
            <div className="basis-1/2">
              <h1 className="capitalize text-[24px] md:text-[32px]">
                Discover Our Hot Deals To Reinvent Your Dream Business
              </h1>
            </div>
            <div className="basis-1/2">
              <p className="md:text-[20px]">
                Explore unbeatable offers to transform your business vision into
                reality! Grab the best offers before they&apos;re gone. With
                exciting discounts and limited-time deals, now is the perfect
                moment to elevate your business. Don&apos;t miss out—act fast!
              </p>
            </div>
          </div>
          <div className=" mt-10 h-[552px] max-md:h-[263px] relative rounded-xl overflow-hidden">
            <Image
              src={"/assets/hot-deals-cover.png"}
              width={900}
              height={900}
              alt="cover img"
              className="w-full h-[552px] max-md:h-[263px]"
            />
            <div className="absolute top-[calc(552px-461px)] right-[1px] w-[170px] md:w-[246px] h-[120px] md:h-[170px] bg-white/35 backdrop-blur-md border border-white rounded-l-[40px] flex items-center justify-end">
              <div className="px-[30px] md:px-[40px] text-white">
                <p className="text-[24px] md:text-[36px] capitalize">
                  Grab the best deal
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-12 mt-10">
            {hotDeals.map((deal, idx) => {
              // Pass the sanitized deal object (with string ID for thumbnail)
              return (
                <HotDealsCard key={deal.id} idx={`${idx + 1}`} {...deal} />
              );
            })}
          </div>
        </div>
      </section>
      <GetInTouchSection />
    </div>
  );
}