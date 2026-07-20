import Image from "next/image";
import { twMerge } from "tailwind-merge";
import BeAPartnerDialogButton from "./BeAPartnerDialogButton";

export default function BecomaAPartnerCard({
  title,
  index,
  listItems,
}: {
  title: string;
  index: number;
  listItems: string[];
}) {
  return (
    <div
      className={twMerge(
        "flex w-full gap-16 max-md:flex-col",
        index % 2 == 0 && "flex-row-reverse"
      )}>
      <div className="basis-1/2 flex flex-col gap-5">
        <h3 className="text-cc-secondary  text-[30px] md:text-[42.7px] capitalize">
          {title} partner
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
      </div>

      <div className="basis-1/2 space-y-3">
        <Image
          src={`/assets/partner-cover-${title}.png`}
          width={488}
          height={284}
          alt="partner cover"
        />
        <BeAPartnerDialogButton
          className="capitalize"
          title={
            title == "academic"
              ? `Become an ${title} partner`
              : `Become a ${title} partner`
          }
          defaultValue={title}
        />
      </div>
    </div>
  );
}
