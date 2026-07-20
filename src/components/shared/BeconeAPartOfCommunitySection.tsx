"use client";

import { useToast } from "@/hooks/use-toast";
import { validate, checkValidationResult } from "@/lib/validation";
import { createDirectus, rest, createItem } from "@directus/sdk";
import { useReCaptcha } from "next-recaptcha-v3";
import Image from "next/image";
import { useState } from "react";

export default function BecomeAPartOfCommunitySection() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();
  const { executeRecaptcha } = useReCaptcha();

  const handleSubscribe = async () => {
    if (!executeRecaptcha) {
      console.error("Execute reCAPTCHA is not ready");
      return;
    }

    const token = await executeRecaptcha("subscribe");

    const recaptchaRes = await fetch("/api/recaptcha", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ token }),
    });

    const recaptchaData = await recaptchaRes.json();

    if (!recaptchaData.success) {
      toast({
        variant: "destructive",
        title: "ReCAPTCHA verification failed",
      });
      return;
    }

    const validationResult = validate<{ email: string }>(
      { email },
      {
        email: {
          required: true,
          match:
            /^(?=[a-zA-Z0-9][a-zA-Z0-9@._%+-]{5,253}$)[a-zA-Z0-9._%+-]{1,64}@(?:(?=[a-zA-Z0-9-]{1,63}\.)[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*\.){1,8}[a-zA-Z]{2,63}$/,
        },
      }
    );
    if (!checkValidationResult(validationResult, toast)) {
      return;
    }
    const client = createDirectus(window.origin + "/api").with(rest());
    try {
      await client.request(createItem("subscribers", { email }));
      setEmail("");
      toast({
        variant: "success",
        title: "You have subscribed successfully",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Something went wrong!",
        description: "Please try again later",
      });
    } finally {
    }
  };

  return (
    <section className="py-16 bg-cc-primary">
      <div className="md:w-container md:mx-auto px-3 max-w-screen">
        <div className="text-center items-center flex flex-col gap-6">
          <h1 className="text-[24px] md:text-[32px]">
            Become a part of the SEVEN VERSE community
          </h1>
          <p className="text-[16px] md:text-[20px]">
            Get latest news and updates, <br /> direct from SEVEN VERSE.
          </p>
          <div className="mt-4 flex h-[45px] md:w-[365px] items-center gap-2">
            <div className="bg-white border border-100 h-[45px] flex items-center px-4 w-full">
              <input
                type="email"
                className="text-sm w-full bg-white outline-none font-secondary"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button
              onClick={handleSubscribe}
              className=" bg-cc-secondary h-[45px] w-[70px] flex items-center justify-center outline-none hover:bg-cc-btn-hover transition-all"
            >
              <Image
                src={"/assets/icons/right-arrow.svg"}
                width={400}
                height={400}
                alt="arrow icon"
                className="w-[14px]"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
