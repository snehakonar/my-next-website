"use client";

import { ReactNode } from "react";
import { Toaster } from "../ui/toaster";
import { ReCaptchaProvider } from "next-recaptcha-v3";

export default function RootContext({ children }: { children: ReactNode }) {
  // Pulls the key from your .env file securely
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

  return (
    <>
      <ReCaptchaProvider reCaptchaKey={siteKey}>
        {children}
        <Toaster />
      </ReCaptchaProvider>
    </>
  );
}