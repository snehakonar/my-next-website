import BorderedCard from "@/components/shared/BorderedCard";
import GetInTouchSection from "@/components/shared/GetInTouchSection";
import RequestQuoteModalButton from "@/components/shared/RequestQuoteModalButton";
import Button from "@/components/ui/custom-button";
import { valueOfSevenVerseData } from "@/data/why-us-page";
import { directusClient } from "@/lib/utils";
import { readItems } from "@directus/sdk";
import Image from "next/image";
import TestimonialSection from "./sections/TestimonialSection";
import BrochureDownloadModalButton from "@/components/shared/BrochureDownloadModalButton";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why Us | SEVEN VERSE",
};

export const fetchCache = "force-no-store";
export const revalidate = 0;

export default async function WhyUsPage() {
  const config = (await directusClient.request(
    readItems("configuration", { fields: ["*"] })
  )) as Record<string, any>;

  const testimonials = await directusClient.request(
    readItems("testimonials", {
      fields: ["*"],
      sort: "-date_created",
      limit: 3,
    })
  );

  const brochure = (await directusClient.request(
    readItems("brochure", { fields: ["*"] })
  )) as Record<string, any>;

  return (
    <div>
      <section className="py-16">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <div className="flex justify-between max-md:flex-col">
            <div className="md:w-[547px] flex flex-col justify-between max-md:gap-4">
              <h1 className="text-[24px] md:text-[32px]">
                We&apos;re on a mission to <br /> bring ideas to life.
              </h1>
              <p className=" md:text-[20px] text-light">
                At SEVEN VERSE Solutions, we provide cost-effective offshore and
                onshore IT development services. Our expert team ensures
                powerful, user-friendly enterprise level solutions that enhance
                your business success.
              </p>

              <hr className="border-[#DCDCDC]" />
              <div className=" space-y-6 max-md:mb-6">
                <div className="flex items-center gap-8">
                  <div className="bg-cc-primary flex justify-center items-center w-[145px] h-[113px] rounded-[20px]">
                    <Image
                      src={`/assets/icons/paper-plane.png`}
                      width={35}
                      height={32}
                      alt="icon"
                    />
                  </div>
                  <div className="">
                    <h6 className="text-[20px] md:text-[24px]">
                      Affordable IT Services
                    </h6>
                    <p className="md:text-[20px] max-md:text-sm text-light">
                      Our affordable development services tailored to enhance
                      your business efficiency.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="bg-cc-primary flex justify-center items-center w-[145px] h-[113px] rounded-[20px]">
                    <Image
                      src={`/assets/icons/settings.svg`}
                      width={35}
                      height={32}
                      alt="icon"
                    />
                  </div>
                  <div className="">
                    <h6 className="text-[20px] md:text-[24px]">
                      Powerful Solution Provider
                    </h6>
                    <p className="md:text-[20px] max-md:text-sm text-light">
                      We deliver robust solutions that drive business success &
                      that meet your needs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Image
                src={`/assets/why-us-cover.png`}
                width={425}
                height={543}
                alt="cover"
              />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-3 max-md:grid-cols-1 gap-6">
            <div className="h-[182px] border rounded-[20px] px-7 flex flex-col justify-center gap-4">
              <div className="flex gap-4">
                <Image
                  src={`/assets/icons/work-life-balance.svg`}
                  width={25}
                  height={25}
                  alt="icon"
                />
                <p className="text-[22px]">Work-Life Balance</p>
              </div>
              <p className="text-sm">
                We prioritize work-life balance, fostering a culture that
                supports personal well-being and professional success.
              </p>
            </div>

            <div className="h-[182px] border rounded-[20px] px-7 flex flex-col justify-center gap-4">
              <div className="flex gap-4">
                <Image
                  src={`/assets/icons/work-anywhere.svg`}
                  width={25}
                  height={25}
                  alt="icon"
                />
                <p className="text-[22px]">Work Anywhere</p>
              </div>
              <p className="text-sm">
                Embrace flexibility with our work-anywhere policy, empowering
                you to achieve productivity from any location.
              </p>
            </div>

            <div className="h-[182px] border rounded-[20px] px-7 flex flex-col justify-center gap-4">
              <div className="flex gap-4">
                <Image
                  src={`/assets/icons/improved-inclusivity.svg`}
                  width={25}
                  height={25}
                  alt="icon"
                />
                <p className="text-[22px]">Improved Inclusivity</p>
              </div>
              <p className="text-sm">
                We champion inclusivity, creating a diverse workplace where
                every voice is valued & every background is celebrated.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-cc-primary">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <h2 className=" text-[24px] md:text-[32px] text-cc-secondary">
            Our operational process — How We Work For Our Customers
          </h2>
          <div className="mt-12 flex max-md:flex-col gap-16 items-center">
            <Image
              src={"/assets/why-us-sec-2-cover.png"}
              width={296}
              height={562}
              alt="cover"
              className="max-md:h-[350px] max-md:object-cover rounded-xl"
            />
            <div className="grid grid-cols-2 max-md:grid-cols-1 gap-10">
              <div className="flex flex-col gap-2 max-md:gap-1">
                <p className="font-secondary text-[24px] md:text-[32px]">01</p>
                <p className="text-[24px] md:text-[30px]">
                  Project <br /> Documentation
                </p>
                <p className="text-light">
                  We ensure comprehensive project documentation for clarity and
                  effective collaboration.
                </p>
              </div>

              <div className="flex flex-col gap-2 max-md:gap-1">
                <p className="font-secondary text-[24px] md:text-[32px]">02</p>
                <p className="text-[24px] md:text-[30px]">
                  Ticket Based <br /> Development
                </p>
                <p className="text-light">
                  Our ticket-based system streamlines task management and
                  enhances team productivity.
                </p>
              </div>

              <div className="flex flex-col gap-2 max-md:gap-1">
                <p className="font-secondary text-[24px] md:text-[32px]">03</p>
                <p className="text-[24px] md:text-[30px]">
                  Agile Process <br /> Management
                </p>
                <p className="text-light">
                  We utilize agile methodologies to adapt quickly and deliver
                  high-quality solutions efficiently.
                </p>
              </div>

              <div className="flex flex-col gap-2 max-md:gap-1">
                <p className="font-secondary text-[24px] md:text-[32px]">04</p>
                <p className="text-[24px] md:text-[30px]">
                  QA Before <br />
                  Delivery
                </p>
                <p className="text-light">
                  Rigorous quality assurance is conducted before delivery to
                  guarantee flawless, reliable products.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <div className="text-center flex flex-col gap-10">
            <h2 className="text-[34px] md:text-5xl">Values of SEVEN VERSE</h2>
            <p className="md:text-lg">
              At SEVEN VERSE, we value innovation and teamwork to drive business
              growth. Our expert Indian software programmers deliver tailored
              solutions that enhance ROI, boost productivity, and reduce
              operational costs. With a strong focus on commitment, ownership,
              and positivity, we turn your vision into reality.
            </p>
          </div>

          <div className="mt-16 md:grid md:grid-cols-3 flex flex-nowrap max-md:overflow-x-scroll gap-10 max-md:p-4">
            {valueOfSevenVerseData.map((item, idx) => {
              return <BorderedCard key={idx} {...item} />;
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-cc-primary">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <h3 className="text-cc-secondary text-[24px] md:text-[32px]">
            Since our inception, we&apos;ve dedicatedly brought projects to
            success.
          </h3>

          <div className="mt-10 flex max-md:flex-col gap-14">
            <Image
              src={`/assets/why-us-sec-4-cover.png`}
              width={485}
              height={355}
              alt="cover"
            />
            <div className="flex flex-col justify-between max-md:gap-6">
              <h3 className="text-[24px] md:text-[26px]">
                Expanding a business is hard. We develop visual identities &
                digital presences that engage more audience.
              </h3>
              <p className="">
                We excel at solving complex business challenges through agility
                and innovation. Our expertise lies in crafting compelling brand
                identities and effective digital strategies that captivate and
                engage a wider audience. By integrating innovative design with
                strategic digital solutions, we drive growth and enhance
                visibility.
              </p>
              <div className="">
                <BrochureDownloadModalButton fileKey={brochure.brochure_file}>
                  <Button>Download Brochure</Button>
                </BrochureDownloadModalButton>
                <RequestQuoteModalButton>
                  <Button variant="underline" className="capitalize">
                    Request a quote
                  </Button>
                </RequestQuoteModalButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {config.show_testimonials && (
        <TestimonialSection testimonials={testimonials} />
      )}

      <GetInTouchSection />
    </div>
  );
}
