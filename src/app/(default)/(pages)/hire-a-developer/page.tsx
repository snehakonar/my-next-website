import CallbackRequestModalButton from "@/components/shared/CallbackRequestModalButton";
import DescCard from "@/components/shared/DescCard";
import HireADevCard from "@/components/shared/HireADevCard";
import HireADevModalButton from "@/components/shared/HireADevModalButton";
import Button from "@/components/ui/custom-button";
import { hireADevDescData, whyHireDevsData } from "@/data/hire-a-dev-page";
import { directusClient, getAssetUri } from "@/lib/utils";
import { readItems } from "@directus/sdk";
import { Metadata } from "next";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

export const metadata: Metadata = {
  title: "Hire A Developer | SEVEN VERSE",
};
export const fetchCache = "force-no-store";
export const revalidate = 0;

export default async function HireADeveloper() {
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
          <div
            className={twMerge(
              "flex justify-between max-md:flex-col max-md:gap-6",
              !config.show_testimonials && "items-center"
            )}
          >
            <div className="md:w-[752px]">
              <h1 className="capitalize text-[24px] md:text-[32px]">
                Hire Dedicated Developers To guarantee the future of the things
                you care about
              </h1>
              <p className="mt-6 md:text-[20px]">
                Ensure the future of your projects by hiring dedicated
                developers who offer expertise, flexibility, and a strong
                commitment to your long-term success.
              </p>
            </div>

            <div className="flex flex-col items-end justify-between max-md:gap-3">
              {config.show_testimonials && (
                <>
                  <div className="inline-flex flex-nowrap">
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
                </>
              )}

              <HireADevModalButton>
                <Button>Hire a Developer</Button>
              </HireADevModalButton>
            </div>
          </div>

          <div className=" mt-16 flex justify-between gap-5 max-md:flex-col">
            <div className="  bg-cc-primary h-[300px] md:h-[360px] w-full px-[54px] py-[37px] md:py-[57px] flex flex-col border border-300 rounded-2xl">
              <Image
                src={`/assets/icons/quote-black.svg`}
                alt="quote"
                width={30}
                height={30}
              />
              <div className=" w-[210px] self-end">
                <h2 className="text-[28px] md:text-[32px]">
                  Need Top-tier Software Development?
                </h2>
                <div className="text-right mt-6">
                  <CallbackRequestModalButton>
                    <Button variant="outlined" className="">
                      Book A Call
                    </Button>
                  </CallbackRequestModalButton>
                </div>
              </div>
            </div>
            <Image
              src={`/assets/hire-a-dev-cover.png`}
              width={648}
              height={360}
              alt="hire a dev"
            />
          </div>
        </div>
      </section>

      <section className="py-16 pb-36">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <div className="text-center flex flex-col gap-10">
            <h2 className="text-[34px] md:text-5xl">
              Why Hire Developers From SEVEN VERSE?
            </h2>
            <p className="md:text-lg">
              If you&apos;re looking to drive business growth with advanced
              software solutions, our dedicated Indian software programmers and
              developers can bring your vision to life. Hire top software
              developers from us to get custom-tailored solutions that boost
              your business by increasing ROI, improving productivity, and
              reducing operational costs efficiently.
            </p>
          </div>

          <div className="mt-20 space-y-20">
            {whyHireDevsData.map((item, i) => {
              return <HireADevCard key={i} index={i + 1} {...item} />;
            })}
          </div>
        </div>
      </section>

      <section className="py-16 relative bg-cc-primary -z-10">
        <div className="absolute w-full top-0 left-0 h-[30px] bg-gradient-to-b from-[#9d4b154b] to-cc-primary"></div>
        <div className="md:w-container md:mx-auto px-3 max-w-screen z-10 relative">
          <h2 className="text-cc-secondary text-[24px] md:text-[32px] uppercase">
            Process of HIRING a DEVELOPER —{" "}
          </h2>

          <div className="mt-10 grid grid-cols-2 max-md:grid-cols-1 gap-10">
            {hireADevDescData.map((item, idx) => {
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

      <section className="py-28">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <div className="text-center flex flex-col gap-10">
            <h2 className="text-[34px] md:text-5xl">
              Unlocking Value-Driven Expertise
            </h2>
            <p className="md:text-lg">
              SEVEN VERSE specializes in delivering optimal technology solutions
              that enhance gains for global clients. Our expert team of software
              programmers is well-versed in a variety of technologies, including
              mobility, web development, Blockchain, and AI. Trust SEVEN VERSE
              to fulfill all your development needs with cutting-edge innovation
              and reliability.
            </p>
          </div>

          <div className="mt-20 grid grid-cols-3 max-md:grid-cols-1 gap-20">
            <div className=" block h-[380px] md:h-[414px] rounded-2xl overflow-hidden">
              <div className="h-[168px] bg-[url(/assets/hire-a-dev-card-type2-cover-1.png)] bg-cover bg-center"></div>
              <div className="bg-gray-100 h-[calc(380px-168px)] md:h-[calc(414px-168px)] px-8 py-6 flex flex-col justify-between">
                <h5 className="text-[22px] md:text-[24px] text-cc-secondary md:mt-4">
                  Solo Experts
                </h5>
                <p>
                  Skilled professionals providing tailored solutions for unique
                  projects.
                </p>
                <HireADevModalButton>
                  <Button className="w-fit">Hire Now</Button>
                </HireADevModalButton>
              </div>
            </div>

            <div className=" block h-[380px] md:h-[414px] rounded-2xl overflow-hidden">
              <div className="h-[168px] bg-[url(/assets/hire-a-dev-card-type2-cover-2.png)] bg-cover bg-center"></div>
              <div className="bg-gray-100 h-[calc(380px-168px)] md:h-[calc(414px-168px)] px-8 py-6 flex flex-col justify-between">
                <h5 className="text-[22px] md:text-[24px] text-cc-secondary md:mt-4">
                  Dev Squads
                </h5>
                <p>
                  Agile teams collaborating to deliver high-quality software
                  solutions swiftly.
                </p>
                <HireADevModalButton>
                  <Button className="w-fit">Hire Now</Button>
                </HireADevModalButton>
              </div>
            </div>

            <div className=" block h-[380px] md:h-[414px] rounded-2xl overflow-hidden">
              <div className="h-[168px] bg-[url(/assets/hire-a-dev-card-type2-cover-3.png)] bg-cover bg-center"></div>
              <div className="bg-gray-100 h-[calc(380px-168px)] md:h-[calc(414px-168px)] px-8 py-6 flex flex-col justify-between">
                <h5 className="text-[22px] md:text-[24px] text-cc-secondary md:mt-4">
                  Cloud Architects
                </h5>
                <p>
                  Experts designing scalable cloud infrastructure for optimal
                  performance.
                </p>
                <HireADevModalButton>
                  <Button className="w-fit">Hire Now</Button>
                </HireADevModalButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-cc-primary">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <div className="flex gap-16 max-md:flex-col">
            <div className="basis-1/2 flex flex-col gap-4">
              <h6 className="text-[24px] md:text-[32px]">
                Smart Builds with Top Talent
              </h6>
              <p className="md:text-[20px]">
                Looking to elevate your software projects? Hire our expert
                developers for unmatched innovation and efficiency today!
              </p>
              <div className=" mt-10 h-[243px] bg-slate-200 relative rounded-xl overflow-hidden">
                <Image
                  src={"/assets/hire-a-dev-last-sec-img-2.png"}
                  width={483}
                  height={243}
                  alt="cover img"
                  className="w-full h-[243px]"
                />
                <div className="absolute bottom-0 left-0 w-[160px] md:w-[257px] h-[90px] md:h-[107px] bg-black/40 backdrop-blur-md border border-white rounded-tr-[40px] rounded-bl-xl flex items-center justify-end">
                  <div className="px-[28px] md:px-[34px] text-white">
                    <p className="text-[20px] md:text-[24px] capitalize">
                      Hire expert developer
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="basis-1/2 flex flex-col max-md:gap-6 justify-between">
              <Image
                src={"/assets/hire-a-dev-last-sec-img-1.png"}
                width={483}
                height={243}
                alt="cover img"
                className="w-full h-[243px]"
              />
              <div className="flex justify-between max-md:gap-3">
                <div className="max-md:flex max-md:flex-col max-md:gap-2">
                  <h6 className="text-[20px] md:text-[24px] text-cc-secondary">
                    Certified Team
                  </h6>
                  <p className="max-md:text-[14px]">
                    Our team delivers trusted solutions with proven expertise.
                  </p>
                </div>
                <div className="max-md:flex max-md:flex-col max-md:gap-2">
                  <h6 className="text-[20px] md:text-[24px] text-cc-secondary">
                    Trusted Company
                  </h6>
                  <p className="max-md:text-[14px]">
                    We committed to delivering reliable, quality solutions.
                  </p>
                </div>
              </div>

              <HireADevModalButton>
                <Button className="w-fit">Hire A Developer</Button>
              </HireADevModalButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
