import Image from "next/image";

export default function BorderedCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="h-[380px] max-md:min-w-[255px] border rounded-[20px] px-5 flex flex-col items-center justify-center gap-2 hover:scale-105 hover:border-cc-secondary transition-all">
      <div className="size-[74px] relative">
        <div className="size-[64px] bg-gradient-to-t from-[#FFAC60] to-[#FFE3C157] rounded-[15px]"></div>
        <div className="size-[64px] absolute right-0 bottom-0 rounded-[15px] z-10 bg-[#EEEEEE9C] backdrop-blur-sm border-2 border-white flex justify-center items-center">
          <Image
            src={`/assets/icons/${icon}.svg`}
            width={30}
            height={30}
            alt="icon"
            // className="-mt-2"
          />
        </div>
      </div>

      <p className="text-[24px] md:text-[30px]">{title}</p>
      <p className="text-light text-center md:text-[20px]">{description}</p>
    </div>
  );
}
