import BecomaAPartnerCard from "@/components/shared/BecomeAPartnerCard";
import DescCard from "@/components/shared/DescCard";
import GetInTouchSection from "@/components/shared/GetInTouchSection";
import Button from "@/components/ui/custom-button";
import {
  beAPartnerDescData,
  whyBeAPartnerData,
} from "@/data/be-a-partner-page";
import Image from "next/image";
import BeAPartnerDialogButton from "@/components/shared/BeAPartnerDialogButton";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Be a partner | SEVEN VERSE",
};

export default function BeAPartnerPage() {
  return (
    <div>
      <section className="py-16 pt-8">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <div className="flex max-md:flex-col max-md:gap-6">
            <div className="basis-1/2">
              <h1 className="capitalize text-[24px] md:text-[32px]">
                Partner Up With SEVEN VERSE <br /> To Grow Faster Than Ever
              </h1>
            </div>
            <div className="basis-1/2">
              <p className="md:text-[20px]">
                Join our Partner Program today to accelerate your business
                growth, gain exclusive benefits, and boost revenue faster than
                ever!
              </p>
              <BeAPartnerDialogButton
                className="capitalize mt-4"
                title="Becoma a partner"
              />
            </div>
          </div>

          <div className=" mt-10 h-[552px] max-md:h-[263px] relative rounded-xl overflow-hidden">
            <Image
              src={"/assets/be-a-partner-cover.png"}
              width={900}
              height={900}
              alt="cover img"
              className="w-full h-[552px] max-md:h-[263px]"
            />
            <div className="absolute bottom-0 right-0 w-[240px] md:w-[339px] h-[110px] md:h-[147px] bg-black/35 backdrop-blur-md border border-white rounded-tl-[40px] rounded-br-xl flex items-center justify-end">
              <div className="px-[28px] md:px-[34px] text-white">
                <p className="text-[24px] md:text-[36px] capitalize">
                  Join our <br /> partner program
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex gap-5">
            <p className="font-bold mt-3">—</p>
            <p className="text-[24px] md:text-[32px]">
              We are dedicated to helping partners achieve business goals with
              expert advice, strategic planning, and innovative ideas. Together,
              we grow and succeed.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 relative bg-cc-primary -z-10">
        <div className="absolute w-full top-0 left-0 h-[30px] bg-gradient-to-b from-[#9d4b154b] to-cc-primary"></div>
        <div className="md:w-container md:mx-auto px-3 max-w-screen z-10 relative">
          <h2 className="text-cc-secondary text-[24px] md:text-[32px] uppercase">
            Process of becoming a partner —{" "}
          </h2>

          <div className="mt-10 grid grid-cols-2 max-md:grid-cols-1 gap-10">
            {beAPartnerDescData.map((item, idx) => {
              return (
                <DescCard
                  key={idx}
                  sequence={`${idx + 1}`.padStart(2, "0")}
                  {...item}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <div className="text-center flex flex-col gap-10">
            <h2 className="text-[34px] md:text-5xl">
              Partner with us to achieve business success together!
            </h2>
            <p className="md:text-lg">
              Discover the magic of Seven Verse with our tailored programs! Our
              five unique programs are designed to meet your needs and enhance
              your offerings for clients. Explore today!
            </p>
          </div>

          <div className="mt-20 space-y-20">
            {whyBeAPartnerData.map((item, i) => {
              return <BecomaAPartnerCard key={i} index={i + 1} {...item} />;
            })}
          </div>
        </div>
      </section>

      <GetInTouchSection />
    </div>
  );
}
