"use client";

import Button from "@/components/ui/custom-button";
import { PhoneInputInline } from "@/components/ui/phone-input-inline";
import { toast } from "@/hooks/use-toast";
import {
  checkValidationResult,
  validate,
  ValidationRules,
} from "@/lib/validation";
import { createDirectus, rest, createItem } from "@directus/sdk";
import { useReCaptcha } from "next-recaptcha-v3";
import { ChangeEventHandler, useState } from "react";

type InitialStateType = {
  full_name: string;
  email: string;
  country_name: string;
  dial_code: string;
  whatsapp_number: string | undefined;
  message: string;
};

const initialState: InitialStateType = {
  full_name: "",
  email: "",
  country_name: "India",
  dial_code: "+91",
  whatsapp_number: "",
  message: "",
};

const validationRules: ValidationRules = {
  full_name: {
    required: true, // Full name is required
  },
  email: {
    required: true, // Email is required
    match:
      /^(?=[a-zA-Z0-9][a-zA-Z0-9@._%+-]{5,253}$)[a-zA-Z0-9._%+-]{1,64}@(?:(?=[a-zA-Z0-9-]{1,63}\.)[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*\.){1,8}[a-zA-Z]{2,63}$/, // Your preferred email regex
  },
  country_name: {
    required: true, // Country name is required
  },
  dial_code: {
    required: true, // Dial code is required
    match: /^\+[0-9]{1,4}$/, // Dial code format: + followed by up to 4 digits
  },
  whatsapp_number: {
    required: true, // WhatsApp number is required
    match:
      /\+(9[976]\d|8[987530]\d|6[987]\d|5[90]\d|42\d|3[875]\d|2[98654321]\d|9[8543210]|8[6421]|6[6543210]|5[87654321]|4[987654310]|3[9643210]|2[70]|7|1)\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*(\d{1,2})$/, // Your preferred regex for WhatsApp/contact number
  },
  message: {
    required: true, // Message is required
    custom: (value: string) => {
      if (value.length < 10) {
        return "Message must be at least 10 characters";
      }
      return true;
    },
  },
};

export default function MessageBox() {
  const [formState, setFormState] = useState({
    ...initialState,
  });
  const { executeRecaptcha } = useReCaptcha();

  const handleChange: ChangeEventHandler<
    HTMLInputElement | HTMLTextAreaElement
  > = (e) => {
    setFormState((st) => ({ ...st, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!executeRecaptcha) {
      console.error("Execute reCAPTCHA is not ready");
      return;
    }

    const token = await executeRecaptcha("message");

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
    const validationResult = validate<InitialStateType>(
      formState,
      validationRules
    );
    if (!checkValidationResult(validationResult, toast)) {
      return;
    }
    const client = createDirectus(window.origin + "/api").with(rest());
    try {
      await client.request(createItem("messages", formState));
      setFormState(initialState);
      toast({
        variant: "success",
        title: "Your request has been submitted",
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
    <div>
      <div>
        <p className="inline-block text-[32px] border-b border-black pb-6 px-3">
          Leave us a Message
        </p>
      </div>
      <form className="mt-10 flex flex-col h-[412px] justify-between">
        <div className="bg-white border border-300 h-[48px] flex items-center px-4 w-full">
          <input
            type="text"
            className="w-full bg-white outline-none font-secondary"
            placeholder="Full name"
            name="full_name"
            value={formState.full_name}
            onChange={handleChange}
          />
        </div>

        <div className="bg-white border border-300 h-[48px] flex items-center w-full">
          <PhoneInputInline
            value={formState.whatsapp_number}
            onChange={(val) =>
              setFormState((state) => ({ ...state, whatsapp_number: val }))
            }
            onLocationChange={(val) =>
              setFormState((state) => ({
                ...state,
                country_name: val.label,
                dial_code: val.indicatif,
              }))
            }
            countrySelectClassName="border-none"
          />
        </div>

        <div className="bg-white border border-300 h-[48px] flex items-center px-4 w-full">
          <input
            type="email"
            className="w-full bg-white outline-none font-secondary"
            placeholder="Email"
            name="email"
            value={formState.email}
            onChange={handleChange}
          />
        </div>

        <div className="bg-white border border-300 flex items-center px-4 py-3 w-full">
          <textarea
            rows={4}
            className="w-full bg-white outline-none font-secondary resize-none"
            placeholder="Compose or message"
            name="message"
            value={formState.message}
            onChange={handleChange}
          ></textarea>
        </div>
        <Button variant="primary" className="w-fit" onClick={handleSubmit}>
          Send Message
        </Button>
      </form>
    </div>
  );
}
