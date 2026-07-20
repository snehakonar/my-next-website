import { getAssetUri } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type THotDealsCardProps = {
  category?: any;
  segment?: string;
  idx?: string;
  thumbnail?: string;
  button_link?: string;
};

export default function HotDealsCard({
  category,
  segment,
  thumbnail,
  idx,
  button_link,
}: THotDealsCardProps) {
  return (
    <div className=" h-[490px] md:h-[586px] flex flex-col justify-between">
      <div className={`h-[400px] md:h-[491px] rounded-2xl overflow-hidden `}>
        <Image
          src={getAssetUri(thumbnail as string)}
          width={491}
          height={491}
          alt="hot deal img"
          className="object-cover object-center md:size-[491px]"
        />
      </div>
      <div className=" flex justify-between">
        <div className="capitalize">
          <p className=" text-[25px]">{category.name}</p>
          <p className="text-[22px] text-light">{segment}</p>
        </div>
        <Link href={button_link ?? "#"} target="_blank">
          <button className="size-[70px] bg-cc-gray rounded-full flex justify-center items-center hover:bg-cc-secondary group/chevright transition-all">
            <ChevronRight className="size-[26px] group-hover/chevright:text-white" />
          </button>
        </Link>
      </div>
    </div>
  );
}
