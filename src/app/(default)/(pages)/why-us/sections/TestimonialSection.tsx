"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { getAssetUri } from "@/lib/utils";
import Image from "next/image";

export default function TestimonialSection({
  testimonials,
}: {
  testimonials: any[];
}) {
  return (
    <section className="py-32">
      <div className="md:w-container md:mx-auto mx-[70px] max-w-screen">
        <div className="text-center flex flex-col gap-6">
          <h2 className="text-[24px]">What Our Customers Say</h2>
          <p className="text-lg">
            See how our customers are growing their businesses and getting
            incredible results.
          </p>
        </div>

        <div className="mt-20">
          <Carousel>
            <CarouselContent className="py-16">
              {testimonials.map((item) => {
                return (
                  <CarouselItem key={item.id}>
                    <div className="relative rounded-lg md:w-[710px] h-[311px] mx-auto text-center border flex flex-col justify-between">
                      <div className="absolute -top-12 z-20 rounded-full size-[96px] overflow-hidden left-1/2 -translate-x-1/2">
                        {item.profile_picture ? (
                          <Image
                            src={getAssetUri(item.profile_picture)}
                            width={100}
                            height={100}
                            alt="pfp"
                            className="size-[96px] "
                          />
                        ) : (
                          <div className="text-4xl font-semibold font-secondary bg-cc-primary flex justify-center items-center w-full h-full">
                            <p>{item.customer_name?.charAt(0) ?? "C"}</p>
                          </div>
                        )}
                      </div>

                      <div className=" grow rounded-t-lg flex items-center relative overflow-hidden">
                        <div className="absolute bg-cc-secondary h-2 top-0 w-full"></div>
                        <p className="max-md:pt-8 md:px-20 px-5 line-clamp-6">
                          {item.feedback_text}
                        </p>
                      </div>
                      <div className="border-t py-4">
                        <p className="uppercase text-[18px] font-semibold line-clamp-5">
                          {item.customer_name}
                        </p>
                        <p>{item.designation}</p>
                        <p>{item.business_name}</p>
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
