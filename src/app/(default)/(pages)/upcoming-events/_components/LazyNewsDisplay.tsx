"use client";

import NewsCardType1 from "@/components/shared/NewsCardType1"; 
import Button from "@/components/ui/custom-button";
import { useEffect, useState } from "react";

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

export default function LazyNewsDisplay() {
  const [articles, setArticles] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const INITIAL_OFFSET = 7;
  const LIMIT = 6;

  async function getArticles(currentPage: number) {
    setIsLoading(true);
    try {
      const startOffset = INITIAL_OFFSET + ((currentPage - 1) * LIMIT);
      
      // FIXED: Removed the featured filter so it matches the main page exactly
      // Inside your getArticles function:
const res = await fetch(
  // CHANGED: populate=image is now populate=*
  `https://cms.lawango.org/api/upcoming-events?populate=*&sort=id:desc&pagination[start]=${startOffset}&pagination[limit]=${LIMIT}`
);
      const json = await res.json();
      
      if (json?.data) {
        setArticles((prev) => [...prev, ...json.data]);
        
        if (json.data.length < LIMIT) {
          setHasMore(false);
        }
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Failed to load more events", error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (page > 1) {
      getArticles(page);
    }
  }, [page]);

  const handleLoadMore = () => {
    if (!isLoading) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <>
      {articles.length > 0 &&
        articles.map((item) => (
          <NewsCardType1
            key={item.documentId || item.id}
            id={item.slug || item.documentId || item.id}
            images={getStrapiImages(item)}
            title={item.title}
            description={item.description}
            dateCreated={item.eventDate || item.publishedAt}
          />
        ))}

      {/* FIXED: Uncommented the button and updated the grid classes to col-span-full */}
      {hasMore && (
        <div className="col-span-full flex justify-center w-full mt-10">
          <Button 
            onClick={handleLoadMore} 
            variant="outlined" 
            className="hover:bg-[#2e7d32] w-40"
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Load more"}
          </Button>
        </div>
      )}
    </>
  );
}