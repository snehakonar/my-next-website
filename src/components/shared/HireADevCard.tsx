import Image from "next/image";
import { twMerge } from "tailwind-merge";

export default function HireADevCard({
  index,
  title,
  listItems,
}: {
  index: number;
  title: string;
  listItems: string[];
}) {
  return (
    <div
      className={twMerge(
        "flex w-full gap-16 max-md:flex-col",
        index % 2 == 0 && "flex-row-reverse"
      )}
    >
      <div className="basis-1/2 flex flex-col gap-5">
        <h3 className="text-cc-secondary text-[30px] md:text-[42.7px] capitalize">
          {title}
        </h3>
        {listItems.map((item, i) => {
          return (
            <div key={i} className="flex items-center gap-3">
              <Image
                src={`/assets/icons/green-check.svg`}
                width={20}
                height={20}
                className="size-4"
                alt="green check"
              />
              <p>{item}</p>
            </div>
          );
        })}
        {/* <div className="flex items-center gap-3">
          <Image
            src={`/assets/icons/green-check.svg`}
            width={20}
            height={20}
            className="size-4"
            alt="green check"
          />
          <p>
            Get access to preferred support, a sandbox environment and all the
            other benefits of our partner program
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Image
            src={`/assets/icons/green-check.svg`}
            width={20}
            height={20}
            className="size-4"
            alt="green check"
          />
          <p>
            Take advantage of joint marketing activities and collaborations with
            technology partners
          </p>
        </div> */}
      </div>

      <div className="basis-1/2 space-y-3">
        <Image
          src={`/assets/hire-a-dev-card-cover-${index}.png`}
          width={488}
          height={284}
          alt="partner cover"
        />
      </div>
    </div>
  );
}
