import Image from "next/image";
import Link from "next/link";

export default function SocialCard({
  socialName = "facebook",
  url,
  handleName,
}: {
  socialName?: string;
  url?: string;
  handleName?: string;
}) {
  return (
    <Link href={url ?? ""} target="_blank">
      <div className="flex gap-6">
        <Image
          src={`/assets/socials/${socialName}.png`}
          height={100}
          width={100}
          alt="social icon"
          className="size-[40px] object-contain "
        />
        <div className="">
          <p className="text-xs text-cc-secondary uppercase">{socialName}</p>
          <span>{handleName}</span>
        </div>
      </div>
    </Link>
  );
}
