import Image from "next/image";
import Link from "next/link";

export default function FooterSocialIcon({
  socialName,
  url,
}: {
  url?: string;
  socialName: string;
}) {
  return (
    <Link href={url ?? "#"} target="_blank">
      <button className="rounded-full size-[31px] bg-cc-gray hover:bg-[#263238] transition-all flex justify-center items-center group/social">
        <Image
          src={`/assets/socials/${socialName}-gray.svg`}
          width={50}
          height={50}
          alt={`${socialName} icon`}
          className="size-[14px] group-hover/social:hidden"
        />
        <Image
          src={`/assets/socials/${socialName}-white.svg`}
          width={50}
          height={50}
          alt={`${socialName} icon`}
          className="size-[14px] hidden group-hover/social:block"
        />
      </button>
    </Link>
  );
}
