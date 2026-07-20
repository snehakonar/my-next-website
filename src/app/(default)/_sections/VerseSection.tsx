import Button from "@/components/ui/custom-button";
import { verseCardsData } from "@/data/home-page";
import VerseCard from "../_components/VerseCard";
import Link from "next/link";

export default function VerseSection() {
  return (
    <section className="py-16">
      <div className="md:w-container md:mx-auto px-3 max-w-screen">
        <div className="text-center flex flex-col gap-10">
          <h2 className="capitalize text-[34px] md:text-5xl">
            Depth of expertise services
          </h2>
          <p className="md:text-lg">
            Introducing SEVEN VERSE Solutions, your premier choice for
            cost-effective, dependable IT services. We specialize in Web
            (including AI-ML), Mobile (including AR-VR), Software, and IoT
            (including PLC programming) solutions. Our expert, certified team
            delivers scalable, secure, and high-performance solutions to boost
            your business growth and ROI.
          </p>
        </div>
      </div>

      <div className="md:w-container md:mx-auto px-3 max-w-screen mt-14 md:grid md:grid-cols-3 flex flex-nowrap gap-14 max-md:overflow-y-scroll">
        {verseCardsData.map((verse, idx) => {
          return <VerseCard key={idx} imgType={idx + 1} {...verse} />;
        })}
        <div className="max-md:hidden col-span-2 flex flex-col gap-8">
          <p className="uppercase">Know more</p>
          <h3 className="text-[45.8px] -mt-5">
            Offering top-tier service with innovative & tailored solutions!
          </h3>
          <p className="text-[19.3px]">
            At SEVEN VERSE Solutions, we specialize in cost-effective,
            high-quality offshore and onshore IT application development
            services. Our expert team leverages extensive technology experience
            to enhance your business operations, providing smart IT solutions.
            We aim to be your trusted IT partner for innovative, efficient
            results.
          </p>
          <Link href={"/what-we-do"}>
            <Button variant="outlined" className="w-[146px] ">
              Explore
            </Button>
          </Link>
        </div>
      </div>
      <div className="md:hidden md:w-container md:mx-auto px-3 max-w-screen mt-10 flex flex-col gap-8">
        <p className="uppercase">Know more</p>
        <h3 className="text-3xl md:text-[45.8px] -mt-5">
          Offering top-tier service with innovative & tailored solutions!
        </h3>
        <p className="md:text-[19.3px]">
          At SEVEN VERSE Solutions, we specialize in cost-effective,
          high-quality offshore and onshore IT application development services.
          Our expert team leverages extensive technology experience to enhance
          your business operations, providing smart IT solutions. We aim to be
          your trusted IT partner for innovative, efficient results.
        </p>
        <Link href={"/what-we-do"}>
          <Button variant="outlined" className="w-[146px] ">
            Explore
          </Button>
        </Link>
      </div>
    </section>
  );
}
