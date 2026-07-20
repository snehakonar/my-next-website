"use client";
import { usePathname } from "next/navigation";
import FooterSocialIcon from "./FooterSocialIcon";
import { useEffect, useState } from "react";

export default function SocialIconsInline({ sharing }: { sharing?: boolean }) {
  const [currentUrl, setCurrentUrl] = useState("");
  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  return (
    <div className="flex gap-4">
      <FooterSocialIcon
        url={
          sharing
            ? `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`
            : "https://www.facebook.com/LaAnWeAs2021"
        }
        socialName="facebook"
      />
      {/* <FooterSocialIcon
        url={
          sharing
            ? `https://twitter.com/intent/tweet?url=${currentUrl}&text=Checkout this article: `
            : "https://x.com/sevenverse_in"
        }
        socialName="x"
      /> */}
      {!sharing && (
        <>
          <FooterSocialIcon
            url="https://wa.me/919475988525"
            socialName="whatsapp"
          />
          <FooterSocialIcon
            url="https://www.instagram.com/lawa_ngo_2021/"
            socialName="instagram"
          />
        </>
      )}
      <FooterSocialIcon
        url={
          sharing
            ? `https://www.linkedin.com/sharing/share-offsite/?url=${currentUrl}`
            : "https://www.linkedin.com/company/lawa-ngo"
        }
        socialName="linkedin"
      />
      {sharing && (
        <FooterSocialIcon
          url={
            sharing
              ? `https://api.whatsapp.com/send?text=${encodeURIComponent(
                  currentUrl
                )}`
              : "#"
          }
          socialName="whatsapp"
        />
      )}
    </div>
  );
}
