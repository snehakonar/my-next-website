import Image from "next/image";

type TVerseCardProps = {
  imgType?: number;
  title?: string;
  description?: string;
};

export default function VerseCard({
  imgType = 1,
  title = "Creative",
  description = "",
}: TVerseCardProps) {
  return (
    <div className="h-[380px] w-[250px] md:h-[480px] md:w-[305.8px] bg-cc-gray flex flex-col justify-between">
      <h5 className="text-[26.7px] mt-12 ml-4 md:mt-20 md:ml-8">
        {title} VERSE
      </h5>
      <div className="flex flex-nowrap overflow-hidden group/verse duration-150">
        <Image
          src={`/assets/verse-cover-type-${imgType}.png`}
          width={500}
          height={500}
          alt="Verse image 1"
          className=" group-hover/verse:-translate-x-[102%] transition-all duration-150"
        />
        <div className="min-w-[250px] md:min-w-[305.8px] group-hover/verse:-translate-x-[100%] transition-all duration-150 p-5 md:p-8">
          <p className="w-full text-sm md:text-[18px]">{description}</p>
        </div>
      </div>
    </div>
  );
}
