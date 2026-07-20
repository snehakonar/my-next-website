import DescCard from "@/components/shared/DescCard";
import { businessDescData } from "@/data/home-page";

export default function BusinessDescSection() {
  return (
    <section className="py-16">
      <div className="md:w-container md:mx-auto px-3 max-w-screen">
        <div className="flex flex-col gap-8">
          <span className="uppercase">Bring innovation</span>
          <h3 className="text-[36px] md:text-[45.8px]  text-cc-secondary">
            Enhancing Business Efficiency with Advanced <br /> Tech Solutions
          </h3>
          <p className="md:text-[19.3px]">
            We embrace cutting-edge software development practices, emphasizing
            quantitative, user-centric, and high-quality processes. This
            approach enables us to deliver substantial work efficiently and
            punctually. By focusing on sustainable and reusable components, we
            achieve cost and time savings, allowing us to effectively serve a
            broad customer base while ensuring flexibility and reliability.
          </p>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-10">
            {businessDescData.map((item, idx) => {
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
      </div>
    </section>
  );
}
