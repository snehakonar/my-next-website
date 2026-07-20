import { directusClient } from "@/lib/utils";
import TestimonialCard from "../_components/TestimonialCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { readItems } from "@directus/sdk";

export default async function TestimonialsSection() {
  const testimonials = await directusClient.request(
    readItems("testimonials", { fields: ["*"], sort: "-date_created" })
  );

  return (
    <section className="py-16">
      <div className="md:w-container md:mx-auto px-3 max-w-screen">
        <div className="flex justify-between gap-4 items-center">
          <div>
            <span>Testimonials</span>
            <h2 className="text-4xl md:text-[40px] mt-2">
              What Our Customers Say
            </h2>
          </div>
          {/* <div className="flex gap-5">
            <button className="size-[70px] bg-cc-gray rounded-full flex justify-center items-center hover:bg-cc-secondary group/chevleft transition-all">
              <ChevronLeft className="size-[26px] group-hover/chevleft:text-white" />
            </button>
            <button className="size-[70px] bg-cc-gray rounded-full flex justify-center items-center hover:bg-cc-secondary group/chevright transition-all">
              <ChevronRight className="size-[26px] group-hover/chevright:text-white" />
            </button>
          </div> */}
        </div>

        <div className="mt-10 flex max-md:flex-nowrap max-md:overflow-x-scroll  justify-between">
          {testimonials.slice(0, 4).map((item) => {
            return (
              <TestimonialCard
                key={item.id}
                feedback_text={item.feedback_text}
                customer_name={item.customer_name}
              />
            );
          })}
          {/* <TestimonialCard />
          <TestimonialCard /> */}
        </div>
      </div>
    </section>
  );
}
