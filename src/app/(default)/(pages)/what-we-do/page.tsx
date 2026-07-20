import Button from "@/components/ui/custom-button";
import { introducingSevenVerseData } from "@/data/what-we-do-page";
import Image from "next/image";
import IntroducingSevenVerseCard from "./_components/IntroducingSevenVerseCard";
import RequestQuoteModalButton from "@/components/shared/RequestQuoteModalButton";
import CallbackRequestModalButton from "@/components/shared/CallbackRequestModalButton";
import { directusClient, getAssetUri } from "@/lib/utils";
import { readItems } from "@directus/sdk";
import BrochureDownloadModalButton from "@/components/shared/BrochureDownloadModalButton";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "What We Do | SEVEN VERSE",
};

export const fetchCache = "force-no-store";
export const revalidate = 0;

export default async function WhatWeDoPage() {
  const config = (await directusClient.request(
    readItems("configuration", { fields: ["*"] })
  )) as Record<string, any>;

  console.log(config);

  const brands = await directusClient.request(
    readItems("brands", { fields: ["*"], sort: "-date_created" })
  );

  const brochure = (await directusClient.request(
    readItems("brochure", { fields: ["*"] })
  )) as Record<string, any>;

  const testimonials = await directusClient.request(
    readItems("testimonials", {
      fields: ["*"],
      sort: "-date_created",
      limit: 3,
    })
  );

  const rating = isNaN(config.avg_ratings) ? 0 : +config.avg_ratings;
  const ratingArr = new Array(Math.floor(rating)).fill(1);

  if (ratingArr.length < rating) {
    ratingArr.push(0.5);
  }
  if (ratingArr.length != 5) {
    while (ratingArr.length < 5) {
      ratingArr.push(0);
    }
  }

  return (
    <div>
      <section className="py-16">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <div className="flex gap-8 max-md:flex-col">
            <div className="flex flex-col justify-between max-md:gap-6">
              <h1 className="text-[24px] md:text-[32px]">
                Transforming businesses through technology.
              </h1>
              <p className="md:text-[20px]">
                We believe that trust and integrity are the foundation of our
                business, and we are committed to maintaining the highest
                ethical standards in everything we do.
              </p>
              <div className="">
                <CallbackRequestModalButton>
                  <Button>Let&apos;s Talk</Button>
                </CallbackRequestModalButton>
                <RequestQuoteModalButton>
                  <Button variant="underline" className="capitalize">
                    Request a quote
                  </Button>
                </RequestQuoteModalButton>
              </div>
            </div>
            <Image
              src={`/assets/what-we-do-cover.png`}
              width={484}
              height={299}
              alt="cover"
            />
          </div>

          {config.show_brands && (
            <div className="mt-10 flex justify-between max-md:flex-col max-md:gap-10">
              <div className="md:min-w-[165px] max-md:text-center">
                <p>Trusted by the world&apos;s biggest brands</p>
              </div>
              <div className=" w-full flex justify-between items-center max-md:grid max-md:grid-cols-3 max-md:place-items-center max-md:gap-6">
                {brands.slice(0, 7).map((brand) => (
                  <Image
                    key={brand.id}
                    src={getAssetUri(brand.logo)}
                    width={100}
                    height={40}
                    alt="brand logo"
                    className="w-[110px] h-[50px] object-contain"
                  />
                ))}
                {/* <Image
                src={`/assets/logos/afterpay.png`}
                width={200}
                height={10}
                alt="brand logo"
                className="w-[108px] h-[20px]"
              />
              <Image
                src={`/assets/logos/basecamp.png`}
                width={200}
                height={10}
                alt="brand logo"
                className="w-[108px] h-[24px]"
              />
              <Image
                src={`/assets/logos/maze.png`}
                width={200}
                height={10}
                alt="brand logo"
                className="w-[98px] h-[18px]"
              />
              <Image
                src={`/assets/logos/afterpay.png`}
                width={200}
                height={10}
                alt="brand logo"
                className="w-[108px] h-[20px]"
              />
              <Image
                src={`/assets/logos/basecamp.png`}
                width={200}
                height={10}
                alt="brand logo"
                className="w-[108px] h-[24px]"
              />
              <Image
                src={`/assets/logos/maze.png`}
                width={200}
                height={10}
                alt="brand logo"
                className="w-[98px] h-[18px]"
              /> */}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <div className="flex max-md:flex-col max-md:gap-6">
            <div className="basis-1/2">
              <h2 className="capitalize text-[24px] md:text-[32px]">
                We Provide the best service with out of the box ideas
              </h2>
            </div>
            <div className="basis-1/2 md:pl-20">
              <p className="md:text-[20px]">
                Experience top-notch services with innovative solutions that
                drive success & set your business apart from the competition.
              </p>
            </div>
          </div>

          <div className=" mt-16 flex justify-between gap-5 max-md:flex-col">
            <div className="  bg-cc-primary h-[300px] md:h-[360px] w-full px-[30px] md:px-[43px] py-[20px] md:py-[28px] flex flex-col justify-between border border-300 rounded-2xl">
              {config.show_testimonials && (
                <>
                  <div>
                    <p className="text-[70px] md:text-[84px] font-secondary">
                      {config.project_delivered_count}
                      <span className="text-cc-secondary">+</span>
                    </p>
                    <p className="md:text-[19px]">
                      Project delivered successfully!
                    </p>
                  </div>
                  <div className="flex flex-col items-end justify-between gap-3">
                    <div className="inline-flex flex-nowrap justify-end">
                      {testimonials.slice(0, 4).map((item, i) => {
                        return (
                          <span
                            key={i}
                            className=" inline-block min-w-[50px] -ml-3 rounded-full overflow-hidden ring-1 ring-white ring-offset-2"
                          >
                            {item.profile_picture ? (
                              <Image
                                src={getAssetUri(item.profile_picture)}
                                width={100}
                                height={100}
                                alt="pfp"
                                className="size-[50px]"
                              />
                            ) : (
                              <div className="text-xl font-semibold font-secondary bg-cc-primary flex justify-center items-center w-full h-full">
                                <p>{item.customer_name?.charAt(0) ?? "C"}</p>
                              </div>
                            )}
                          </span>
                        );
                      })}
                    </div>

                    <div className="flex flex-col items-end">
                      <div className="flex items-center">
                        <p className="mr-3 font-secondary">
                          {" "}
                          ({config.avg_ratings} reviews){" "}
                        </p>
                        {ratingArr.map((rate, i) => {
                          if (rate == 1) {
                            return (
                              <Image
                                key={i}
                                src={`/assets/icons/star-full.svg`}
                                width={50}
                                height={50}
                                alt="star"
                                className="size-6"
                              />
                            );
                          } else if (rate == 0.5) {
                            return (
                              <Image
                                key={i}
                                src={`/assets/icons/star-half.svg`}
                                width={50}
                                height={50}
                                alt="star"
                                className="size-6"
                              />
                            );
                          } else {
                            return (
                              <Image
                                key={i}
                                src={`/assets/icons/star-blank.svg`}
                                width={50}
                                height={50}
                                alt="star"
                                className="size-[27px]"
                              />
                            );
                          }
                        })}
                      </div>
                      <p className="mt-2 text-cc-secondary">
                        Trusted by Customers
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
            <Image
              src={`/assets/what-we-do-sec2-cover.png`}
              width={648}
              height={360}
              alt="hire a dev"
            />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <div className="text-center flex flex-col gap-10">
            <h2 className="text-[34px] md:text-5xl">Introducing SEVEN VERSE</h2>
            <p className="md:text-lg">
              Discover SEVEN VERSE Solutions, your go-to partner for affordable,
              reliable IT services. We excel in cutting-edge Web (AI-ML), Mobile
              (AR-VR), Software, and IoT (including PLC programming) solutions.
              With a skilled, certified team, we deliver scalable, secure,
              high-performance solutions that drive business growth, enhance
              productivity, and maximize ROI.
            </p>
          </div>

          <div className="mt-20 flex flex-col gap-10 *:border-b *:border-[#04061F80] last-of-type:*:border-none">
            {introducingSevenVerseData.map((data, idx) => {
              return (
                <IntroducingSevenVerseCard
                  key={idx}
                  index={`${idx + 1}`.padStart(2, "0")}
                  {...data}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-cc-primary">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <h3 className="text-cc-secondary text-[24px] md:text-[32px]">
            Ready to work with us — We Deliver quality customer experience
          </h3>

          <div className="mt-16 flex gap-10 max-md:flex-col">
            <div className="basis-1/2 bg-white rounded-xl p-8 md:p-12 space-y-6">
              <p>
                We specialize in solving complex business challenges with
                agility and creativity. Our focus is on crafting unique brand
                identities & effective digital strategies that engage audiences.
                By merging innovative design with strategic solutions, we drive
                growth & enhance visibility.
              </p>
              <div className="max-md:flex">
                <BrochureDownloadModalButton fileKey={brochure.brochure_file}>
                  <Button className="max-md:px-4">Download Brochure</Button>
                </BrochureDownloadModalButton>
                <RequestQuoteModalButton>
                  <Button variant="underline" className="capitalize">
                    Request a quote
                  </Button>
                </RequestQuoteModalButton>
              </div>
            </div>

            <div className="basis-1/2 max-w-[478px] flex flex-col justify-center items-end gap-8 md:gap-16">
              <h6 className="text-[24px] md:text-[32px]">
                Embrace cutting-edge tech to stay ahead of the curve
              </h6>
              <p className="md:text-[20px]">
                We believe your digital presence should be memorable and
                impactful for your customers. We embrace this challenge with
                enthusiasm and creativity to make it happen!
              </p>
            </div>
          </div>

          <div className="mt-8 md:mt-16 flex gap-10 max-md:flex-col">
            <div className="basis-1/2 rounded-xl flex flex-col justify-between">
              <div className="p-8 hover:bg-white rounded-xl flex flex-col gap-3 transition">
                <p className="text-2xl">Innovative Process</p>
                <p>
                  Transform your business with our innovative processes that
                  drive efficiency and creativity for outstanding results.
                </p>
              </div>

              <div className="p-8 hover:bg-white rounded-xl flex flex-col gap-3 transition">
                <p className="text-2xl">Research Focused</p>
                <p>
                  Our research-focused approach ensures data-driven decisions
                  that enhance strategies and deliver measurable outcomes.
                </p>
              </div>

              <div className="p-8 hover:bg-white rounded-xl flex flex-col gap-3 transition">
                <p className="text-2xl">Excellence in Delivery</p>
                <p>
                  We pride ourselves on excellence in delivery, providing timely
                  solutions that exceed expectations and ensure client
                  satisfaction.
                </p>
              </div>
            </div>
            <div className="flex jutify-end">
              <Image
                src={`/assets/what-we-do-sec4-cover.png`}
                width={478}
                height={548}
                alt="cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
