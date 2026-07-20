import SocialIconsInline from "@/components/shared/SocialIconsInline";
import Button from "@/components/ui/custom-button";
import Image from "next/image";
import Accordions from "./_components/Accordions";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import MessageBox from "./_components/MessageBox";
import CallbackRequestModalButton from "@/components/shared/CallbackRequestModalButton";
import { directusClient } from "@/lib/utils";
import { readItems } from "@directus/sdk";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help Center | SEVEN VERSE",
};

export const fetchCache = "force-no-store";
export const revalidate = 0;

export default async function HelpCenterPage() {
  const topics = await directusClient.request(
    readItems("faq_topics", { fields: ["*"] })
  );

  return (
    <div>
      <section className="py-16 pt-8">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <h1 className="text-[32px]">Help Center</h1>

          <div className="mt-10 grid grid-cols-2 max-md:grid-cols-1 gap-6">
            <div className="bg-cc-primary h-[252px] max-md:h-[280px]">
              <div className="flex px-8 py-5 gap-3 border-b border-cc-secondary">
                <Image
                  src={`/assets/icons/message.svg`}
                  width={20}
                  height={20}
                  alt="icon"
                />
                <span>Chat</span>
              </div>

              <div className="px-8 mt-5 flex flex-col gap-3">
                <p className="line-clamp-3">
                  Our messaging assistant can quickly solve many issues or
                  direct you to the right person to resolve your query.
                </p>
                <p className="text-cc-success-300">
                  Instant chat always available
                </p>
                <Link href={"https://wa.me/919332027451"} target="_blank">
                  <Button variant="outlined" className="w-fit">
                    Next
                  </Button>
                </Link>
              </div>
            </div>
            <div className="bg-cc-primary h-[252px] max-md:h-[280px]">
              <div className="flex px-8 py-5 gap-3 border-b border-cc-secondary">
                <Image
                  src={`/assets/icons/call.svg`}
                  width={20}
                  height={20}
                  alt="icon"
                />
                <span>Have us call you</span>
              </div>

              <div className="px-8 mt-5 flex flex-col gap-3">
                <p className="line-clamp-3">
                  We&apos;ll first get a few details about your issue and then
                  someone will call you right away.
                </p>
                <p className="text-cc-success-300">
                  Get call back at your preferable time.
                </p>
                <CallbackRequestModalButton>
                  <Button variant="outlined" className="w-fit">
                    Next
                  </Button>
                </CallbackRequestModalButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 pt-0">
        <div className="md:w-container md:mx-auto px-6 max-w-screen">
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-6">
            <div className="">
              <div>
                <p className="inline-block text-[32px] border-b border-black pb-6 px-3">
                  Get in touch
                </p>
              </div>
              <div className="mt-10 flex flex-col h-[412px] justify-between">
                {/* <div className=" absolute -top-3 -right-3 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all bg-gray-100 rounded-full size-10 flex justify-center items-center">
                  <ExternalLink className="size-4 text-black" />
                </div> */}
                <Link
                  href={"https://wa.me/919332027451"}
                  target="_blank"
                  className=" block p-4 px-8 border border-300 relative group cursor-pointer"
                >
                  <div className=" absolute -top-5 -right-5 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all bg-cc-secondary rounded-full size-10 flex justify-center items-center">
                    <ExternalLink className="size-4 text-white" />
                  </div>
                  <p className="font-semibold">WhatsApp Chat:</p>
                  <p className="mt-2 font-secondary">+91 9332027451</p>
                </Link>

                <Link
                  href={"tel:+919332027451"}
                  className="block p-4 px-8 border border-300 relative group cursor-pointer"
                >
                  <div className=" absolute -top-5 -right-5 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all bg-cc-secondary rounded-full size-10 flex justify-center items-center">
                    <ExternalLink className="size-4 text-white" />
                  </div>
                  <p className="font-semibold">Helpline Number:</p>
                  <p className="mt-2 font-secondary">+91 9332027451</p>
                </Link>

                <Link
                  href={"mailto:support@sevenverse.in"}
                  className="block p-4 px-8 border border-300 relative group cursor-pointer"
                >
                  <div className=" absolute -top-5 -right-5 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all bg-cc-secondary rounded-full size-10 flex justify-center items-center">
                    <ExternalLink className="size-4 text-white" />
                  </div>
                  <p className="font-semibold">Email Support:</p>
                  <p className="mt-2 font-secondary">support@sevenverse.in</p>
                </Link>

                <div className="p-4 px-8 border border-300">
                  <div className="flex max-md:flex-col gap-4 md:items-center">
                    <span className="capitalize font-semibold">
                      Follow us on :
                    </span>
                    <SocialIconsInline />
                  </div>
                </div>
              </div>
            </div>

            <MessageBox />
          </div>
        </div>
      </section>

      <section className="py-16 bg-cc-primary">
        <div className="md:w-container md:mx-auto px-3 max-w-screen">
          <h2 className="text-[32px]">What do you need help with?</h2>

          <div className="mt-10 bg-white rounded-lg">
            <div className="flex px-8 py-5 gap-3 border-b border-300">
              <Image
                src={`/assets/icons/book-open.svg`}
                width={20}
                height={20}
                alt="icon"
              />
              <span>FAQs</span>
            </div>
            <div className="px-8">
              <p className="py-4">
                Welcome to our FAQ section! Here, you&apos;ll find answers to
                common questions about our IT services, partnership programs,
                hiring developer process and more. We aim to provide clear
                insights into our offerings, ensuring you have all the
                information needed to make the best decisions for your
                business&apos;s IT needs.
              </p>
              <Accordions topics={topics} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
