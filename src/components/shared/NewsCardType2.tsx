import { directusClient, formatDate, getAssetUri } from "@/lib/utils";
import { readItem } from "@directus/sdk";
import Image from "next/image";
import Link from "next/link";

export default async function NewsCardType2({
  thumbnail,
  title,
  id,
  category,
  dateCreated,
}: {
  id: string;
  thumbnail: string;
  title: string;
  category: { key: string; collection: string };
  dateCreated: string;
}) {
  const categoryDetails = await directusClient.request(
    readItem(category.collection, category.key)
  );
  return (
    <Link
      href={`/upcoming-events/${id}`}
      className="block h-[263px] max-md:h-[210px] relative rounded-xl overflow-hidden"
    >
      <Image
        src={getAssetUri(thumbnail)}
        width={900}
        height={900}
        alt="cover img"
        className="w-full object-cover h-[263px] max-md:h-[210px]"
      />
      <div className="absolute bottom-0 w-full h-[180px] bg-gradient-to-t from-black to-transparent flex flex-col justify-end">
        <div className="px-8 pb-6 flex flex-col justify-between text-white h-[150px] max-md:h-[125px]">
          <div>
            <span className="uppercase text-xs">{categoryDetails.name}</span>
            <h5 className="text-[20px] md:text-[24px] line-clamp-2">{title}</h5>
          </div>
          <div>
            <span className="text-xs font-secondary">
              {formatDate(dateCreated)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
