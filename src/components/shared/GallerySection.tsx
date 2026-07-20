"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

// Match the image object structure
type GalleryItem = {
  id: string | number;
  url: string; 
  alternativeText?: string;
};

export default function GallerySection() {
  const [allImages, setAllImages] = useState<GalleryItem[]>([]); 
  const [displayedImages, setDisplayedImages] = useState<GalleryItem[]>([]); 
  
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  
  const limit = 12; 

  useEffect(() => {
    async function fetchGallery() {
      try {
        // ?populate=* guarantees Strapi includes the media relations
        const res = await fetch("https://cms.lawango.org/api/gallery-pages?populate=*", { cache: "no-store" });
        const json = await res.json();
        
        console.log("Strapi Raw Response:", json);

        let extractedImages: GalleryItem[] = [];
        const firstEntry = json?.data?.[0];

        if (firstEntry) {
          // STRAPI V4 CHECK: Data is nested inside "attributes"
          if (firstEntry.attributes?.images?.data) {
            extractedImages = firstEntry.attributes.images.data.map((img: any) => ({
              id: img.id,
              url: img.attributes?.url,
              alternativeText: img.attributes?.alternativeText,
            }));
          } 
          // STRAPI V5 CHECK: Data is flat
          else if (firstEntry.images && Array.isArray(firstEntry.images)) {
            extractedImages = firstEntry.images;
          }
        }

        // If we successfully found and extracted images, set them to state
        if (extractedImages.length > 0) {
          setAllImages(extractedImages);
          setDisplayedImages(extractedImages.slice(0, limit));
          
          if (extractedImages.length <= limit) {
            setHasMore(false);
          }
        } else {
          setHasMore(false); // No images found in the payload
        }
      } catch (error) {
        console.error("Error fetching gallery images from Strapi:", error);
        setHasMore(false);
      } finally {
        setLoading(false);
      }
    }

    fetchGallery();
  }, []);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    const nextImagesChunk = allImages.slice(0, nextPage * limit);
    
    setDisplayedImages(nextImagesChunk);
    setPage(nextPage);
    
    if (nextImagesChunk.length >= allImages.length) {
      setHasMore(false);
    }
  };

  return (
    <>
      <section className="py-16 bg-white w-full">
        <div className="md:w-container md:mx-auto px-2 max-w-screen">
          
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-normal text-[#263238]">
              Our Gallery
            </h2>
            <p className="text-gray-500 mt-2">Moments captured in time</p>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-1 md:gap-2">
            {displayedImages.map((item) => (
              <div 
                key={item.id} 
                onClick={() => setSelectedImage(item)} 
                className="relative aspect-square w-full overflow-hidden bg-gray-200 group cursor-pointer"
              >
                <Image
                  src={`https://cms.lawango.org${item.url}`}
                  alt={item.alternativeText || "Gallery Image"}
                  fill
                  sizes="(max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-90"
                />
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center min-h-[48px]">
            {loading ? (
              <div className="w-8 h-8 border-4 border-[#2e7d32] border-t-transparent rounded-full animate-spin"></div>
            ) : (
              hasMore && (
                <button
                  onClick={handleLoadMore}
                  className="bg-[#2e7d32] hover:bg-[#1b5e20] text-white px-8 py-3 rounded-full font-medium transition-colors shadow-md"
                >
                  Load More
                </button>
              )
            )}
          </div>

          {!hasMore && displayedImages.length > 0 && !loading && (
            <p className="text-center text-gray-400 mt-8 text-sm">
              You've seen all the photos!
            </p>
          )}

        </div>
      </section>

      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 backdrop-blur-sm p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)} 
        >
          <button 
            className="absolute top-6 right-6 text-white text-4xl font-light hover:text-gray-300 z-50 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            &times;
          </button>

          <div 
            className="relative w-full h-full max-w-5xl max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()} 
          >
            <Image
              src={`https://cms.lawango.org${selectedImage.url}`}
              alt={selectedImage.alternativeText || "Expanded Gallery Image"}
              fill
              className="object-contain" 
              sizes="100vw"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}