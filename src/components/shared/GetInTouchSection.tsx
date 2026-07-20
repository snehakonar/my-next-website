import Image from "next/image";
import SocialCard from "../../app/(default)/_components/SocialCard";
import Button from "@/components/ui/custom-button";
import Link from "next/link";

export default function GetInTouchSection() {
  return (
    <section className="py-16 bg-cc-primary">
      <div className="md:w-container md:mx-auto px-3 max-w-screen">
        <div className="flex flex-col gap-2">
          <span className="uppercase">Social</span>
          <h3 className="text-[32px]">
            Follow us to stay updated with our latest news
          </h3>
        </div>

        <div className="flex max-md:flex-wrap max-md:gap-9 justify-between mt-12">
          <SocialCard
            url="https://www.facebook.com/sevenverse.in"
            socialName="facebook"
            handleName="sevenverse.in"
          />
          <SocialCard
            url="https://x.com/sevenverse_in"
            socialName="x"
            handleName="sevenverse_in"
          />
          <SocialCard
            url="https://www.youtube.com/@SevenVerseSolution"
            socialName="youtube"
            handleName="@SevenVerseSolution"
          />
          <SocialCard
            url="https://www.instagram.com/sevenverse.in"
            socialName="instagram"
            handleName="sevenverse.in"
          />
          <SocialCard
            url="https://www.linkedin.com/company/sevenverse-in"
            socialName="linkedin"
            handleName="sevenverse-in"
          />
        </div>

        <hr className="mt-10 border-dark" />

        <h3 className="text-[32px] mt-20 capitalize">Get in touch</h3>

        <div className="flex flex-col max-md:gap-4 md:flex-row mt-10">
          <div className=" basis-1/2 flex items-baseline text-center">
            <Image
              src={"/assets/contact-cover.png"}
              width={476}
              height={310}
              alt="contact"
              className="h-[310px] object-contain"
            />
          </div>
          <div className="basis-1/2 flex flex-col max-md:gap-5 justify-between">
            <h5 className="text-[28px] md:text-[32px]">
              Connect with Our Expert Team for Tailored Solutions & Support
            </h5>
            <p className="md:text-[20px]">
              Whether you need custom software development, white-label
              services, or expert advice, we are here to assist you. Contact us
              today to discuss your project needs!
            </p>
            <Link href={"/help-center"}>
              <Button className="w-[185px]">Reach Us</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
