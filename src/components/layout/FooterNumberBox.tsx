"use client";

import Image from "next/image";
import { useState } from "react";
import { PhoneInputCustom } from "../ui/phone-input-custom";
import { toast } from "@/hooks/use-toast";
import {
  checkValidationResult,
  validate,
  ValidationRules,
} from "@/lib/validation";
import { useReCaptcha } from "next-recaptcha-v3";
import { Loader2 } from "lucide-react"; 

type InitialStateType = {
  whatsapp_number: string | undefined;
  dial_code: string;
  country_name: string;
};

const initialState: InitialStateType = {
  whatsapp_number: "",
  dial_code: "+91",
  country_name: "India",
};

const validationRules: ValidationRules = {
  whatsapp_number: {
    required: true,
    match:
      /\+(9[976]\d|8[987530]\d|6[987]\d|5[90]\d|42\d|3[875]\d|2[98654321]\d|9[8543210]|8[6421]|6[6543210]|5[87654321]|4[987654310]|3[9643210]|2[70]|7|1)\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*(\d{1,2})$/,
  },
  dial_code: {
    required: true,
    match: /^\+[0-9]{1,4}$/,
  },
  country_name: {
    required: true,
  },
};

export default function FooterNumberBox() {
  const [formState, setFormState] = useState<InitialStateType>(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { executeRecaptcha } = useReCaptcha();

  const handleSubmit = async () => {
    if (!executeRecaptcha) {
      console.error("Execute reCAPTCHA is not ready");
      return;
    }

    const validationResult = validate<InitialStateType>(
      formState,
      validationRules
    );
    
    if (!checkValidationResult(validationResult, toast)) {
      return;
    }

    setIsSubmitting(true);

    try {
      const token = await executeRecaptcha("wa_subscribe");

      const recaptchaRes = await fetch("/api/recaptcha", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      });

      const recaptchaData = await recaptchaRes.json();

      if (!recaptchaData.success) {
        if (process.env.NODE_ENV === "development") {
          console.warn("ReCAPTCHA failed on localhost. Bypassing for local testing.");
        } else {
          toast({
            variant: "destructive",
            title: "ReCAPTCHA verification failed",
          });
          setIsSubmitting(false);
          return;
        }
      }

      // 1. Send data to Strapi v5
      const strapiResponse = await fetch("https://cms.lawango.org/api/whatsapp-users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // IMPORTANT: If your Strapi route is not public, you need this:
          // "Authorization": `Bearer ${process.env.NEXT_PUBLIC_STRAPI_API_TOKEN}`
        },
        body: JSON.stringify({ data: formState }),
      });

      // BETTER ERROR LOGGING: Parse the Strapi error to see exactly what went wrong
      if (!strapiResponse.ok) {
        const errorDetails = await strapiResponse.json();
        console.error("Strapi API Error Details:", errorDetails);
        throw new Error(errorDetails?.error?.message || "Failed to save to CMS");
      }

      // 2. Clear the form and show success
      setFormState(initialState);
      toast({
        variant: "success",
        title: "Successfully Subscribed!",
        description: "You will now receive updates on WhatsApp.",
      });

    } catch (error: any) {
      // Log the specific error message caught from the throw block above
      console.error("WhatsApp Subscription Error:", error.message || error);
      toast({
        variant: "destructive",
        title: "Something went wrong!",
        // Show a more specific error in dev mode if you want, but keep it generic for users
        description: "Please try again later.", 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    // Added relative and z-10 context
    <div className="mt-4 flex h-[45px] gap-2 relative z-10">
      <div className="bg-white flex-1 relative">
        <PhoneInputCustom
          value={formState.whatsapp_number}
          onChange={(val) =>
            setFormState((state) => ({ ...state, whatsapp_number: val }))
          }
          // Added bg-white to ensure the input and its dropdown have a solid background
           
          countrySelectClassName="rounded-none bg-white"
        />
      </div>
      
      <button
        type="button"
        onClick={handleSubmit}
        disabled={isSubmitting}
        className="bg-[#2e7d32] h-[45px] w-[70px] flex items-center justify-center outline-none hover:bg-cc-btn-hover transition-all disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <Loader2 className="w-5 h-5 text-white animate-spin" />
        ) : (
          <Image
            src={"/assets/icons/right-arrow.svg"}
            width={400}
            height={400}
            alt="arrow icon"
            className="w-[14px]"
          />
        )}
      </button>
    </div>
  );
}