import Image from "next/image";

export default function TestimonialCard({
  feedback_text,
  customer_name,
}: {
  feedback_text: string;
  customer_name: string;
}) {
  return (
    <div className="bg-cc-primary max-md:min-w-[300px] md:size-[330px] max-md:h-[300px] max-md:mx-7 rounded-md border border-[#DFDFDF]">
      <Image
        src={"/assets/testimonital-quote-type-1.png"}
        width={500}
        height={500}
        alt="testimonial quote"
        className="size-[64px] mt-10 ml-9"
      />
      <div className="mx-7">
        <p className="md:text-[20px] text-[#585858] mt-10 line-clamp-3">
          {feedback_text}
        </p>
        <p className="uppercase font-medium text-right mt-10">
          &bull; {customer_name}
        </p>
      </div>
    </div>
  );
}
