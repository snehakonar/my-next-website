"use client";

import Button from "@/components/ui/custom-button";
import { useToast } from "@/hooks/use-toast";
import { checkValidationResult, validate } from "@/lib/validation";
import { createDirectus, createItem, rest } from "@directus/sdk";
import { useReCaptcha } from "next-recaptcha-v3";
import { useState } from "react";

export default function SubscribeForm() {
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
    <div className="md:w-[450px] max-md:mt-16 text-lg mt-10 flex gap-3 items-start">
      <div className="w-full">
        <div className="bg-cc-dark p-2 px-4 rounded-lg w-full">
          <input
            type="text"
            className="text-sm w-full bg-cc-dark outline-none text-white placeholder:text-white"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <p className="text-sm text-light mt-2">
          By using this website, you accept our{" "}
          <span className="text-cc-secondary">Terms of Use</span> &{" "}
          <span className="text-cc-secondary">Privacy Statement</span>.
        </p>
      </div>
      <Button onClick={handleSubscribe} variant="primary">
        Get started
      </Button>
    </div>
  );
}
