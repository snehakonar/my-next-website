/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { formatDate } from "@/lib/utils";
import { createDirectus, readItem, rest } from "@directus/sdk";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function NewsCardType1Client({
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
  const [categoryDetails, setCategoryDetails] = useState<any>(null);

  async function getCategory() {
    const client = createDirectus(window.origin + "/api").with(rest());
    const categoryDetails = await client.request(
      readItem(category.collection, category.key)
    );

    setCategoryDetails(categoryDetails);
  }

  useEffect(() => {
    getCategory();
  }, []);

  return (
    <Link
      href={`newsroom/${id}`}
      className=" block h-[468px] max-md:h-[370px] rounded-2xl overflow-hidden">
      <Image
        src={`https://admin.live.sevenverse.in/assets/${thumbnail}`}
        width={500}
        height={500}
        alt="cover img"
        className="w-full h-[267px] object-cover max-md:h-[200px]"
      />
      <div className="bg-gray-100 h-[calc(468px-267px)] max-md:h-[calc(370px-200px)] px-8 py-6 flex flex-col justify-between">
        <div>
          <span className="uppercase text-xs text-light">
            {categoryDetails?.name}
          </span>
          <h5 className="text-[18px] md:text-[23.6px] line-clamp-2">{title}</h5>
        </div>
        <div>
          <span className="text-light text-xs font-secondary">
            {formatDate(dateCreated)}
          </span>
        </div>
      </div>
    </Link>
  );
}
