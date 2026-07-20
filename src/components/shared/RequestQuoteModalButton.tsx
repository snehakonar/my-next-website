"use client";

import Button from "@/components/ui/custom-button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChangeEventHandler, ComponentProps, ReactNode, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Textarea } from "../ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { PhoneInputShadcnUi } from "../ui/phone-input";
import { CurrencyTypes } from "@/@types";
import {
  checkValidationResult,
  validate,
  ValidationRules,
} from "@/lib/validation";
import { useReCaptcha } from "next-recaptcha-v3";

type InitialStateType = {
  full_name: string;
  whatsapp_number: string | undefined;
  country_name: string;
  dial_code: string;
  email: string;
  occupation: string;
  organization: string;
  contribution_amount: string; 
  currency: CurrencyTypes;
};

const initialState: InitialStateType = {
  full_name: "",
  whatsapp_number: "",
  country_name: "India",
  dial_code: "+91",
  email: "",
  occupation: "",
  organization: "",
  contribution_amount: "", 
  currency: "INR",
};

const validationRules: ValidationRules = {
  full_name: { required: true },
  whatsapp_number: {
    required: true, 
    match:
      /\+(9[976]\d|8[987530]\d|6[987]\d|5[90]\d|42\d|3[875]\d|2[98654321]\d|9[8543210]|8[6421]|6[6543210]|5[87654321]|4[987654310]|3[9643210]|2[70]|7|1)\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*(\d{1,2})$/, 
  },
  country_name: { required: true },
  dial_code: {
    required: true, 
    match: /^\+[0-9]{1,4}$/, 
  },
  email: {
    required: true, 
    match:
      /^(?=[a-zA-Z0-9][a-zA-Z0-9@._%+-]{5,253}$)[a-zA-Z0-9._%+-]{1,64}@(?:(?=[a-zA-Z0-9-]{1,63}\.)[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*\.){1,8}[a-zA-Z]{2,63}$/, 
  },
  occupation: { required: true },
  organization: { required: false },
  contribution_amount: {
    required: true, 
    match: /^[0-9]+(\.[0-9]{1,2})?$/, 
  },
  currency: {
    required: true, 
    match: /^[A-Z]{3}$/, 
  },
};

export default function RequestQuoteModalButton({
  children,
}: {
  children: ReactNode;
  className?: ComponentProps<"div">["className"];
}) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [formState, setFormState] = useState(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false); 
  const [isSuccess, setIsSuccess] = useState(false);
  const { executeRecaptcha } = useReCaptcha();

  const handleChange: ChangeEventHandler<
    HTMLInputElement | HTMLTextAreaElement
  > = (e) => {
    setFormState((st) => ({ ...st, [e.target.name]: e.target.value }));
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      setTimeout(() => {
        setIsSuccess(false);
        setFormState(initialState);
      }, 300);
    }
  };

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
      const token = await executeRecaptcha("request_quote");

      const recaptchaRes = await fetch("/api/recaptcha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      if (!recaptchaRes.ok) {
        throw new Error("Your local /api/recaptcha route is missing or broken.");
      }

      const recaptchaData = await recaptchaRes.json();

      if (!recaptchaData.success) {
        if (process.env.NODE_ENV === "development") {
          console.warn("ReCAPTCHA failed on localhost. Bypassing for local testing.");
        } else {
          toast({
            variant: "destructive",
            title: "ReCAPTCHA verification failed",
            className: "bg-[#faf9f6] text-red-600 border-red-200", 
          });
          setIsSubmitting(false);
          return;
        }
      }

      const payloadToSend = {
        ...formState,
        contribution_amount: formState.contribution_amount, 
      };

      const strapiResponse = await fetch("https://cms.lawango.org/api/request-quotes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ data: payloadToSend }), 
      });

      if (!strapiResponse.ok) {
        const errorData = await strapiResponse.json();
        console.error("❌ Strapi Rejected the Request:", errorData);
        
        const strapiErrorMsg = errorData?.error?.message || "Strapi rejected the data.";
        throw new Error(`Strapi Error: ${strapiErrorMsg}`);
      }
      
      setIsSuccess(true);
      
    } catch (error: any) {
      console.error("Submission Error:", error);
      toast({
        variant: "destructive",
        title: "Submission Failed!",
        description: error.message || "Please try again later",
        className: "bg-[#faf9f6] text-red-600 border-red-200", 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      {/* Adjusted padding on the DialogContent when isSuccess is true to make room for the floating checkmark */}
      <DialogContent className={`w-full max-md:px-4 ${isSuccess ? 'md:w-[450px] pt-12 pb-8' : 'md:w-[60%]'} overflow-visible transition-all duration-500 ease-in-out border-none rounded-xl`}>
        
        {!isSuccess ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold font-serif">Donate Us</DialogTitle>
            </DialogHeader>
            <div className="grid gap-6 py-4 mt-2 max-h-[75vh] overflow-y-auto px-2">
              <div className="grid grid-cols-1 md:grid-cols-4 md:items-center gap-2 md:gap-4">
                <Label htmlFor="full_name" className="text-left md:text-right font-serif font-bold text-md">
                  Full Name
                </Label>
                <Input
                  id="full_name"
                  value={formState.full_name}
                  onChange={handleChange}
                  name="full_name"
                  className="md:col-span-3 rounded-lg border-gray-300"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 md:items-center gap-2 md:gap-4">
                <Label htmlFor="whatsapp_number" className="text-left md:text-right font-serif font-bold text-md">
                  WhatsApp Number
                </Label>
                <div className="md:col-span-3">
                    <PhoneInputShadcnUi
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
                    />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 md:items-center gap-2 md:gap-4">
                <Label htmlFor="email" className="text-left md:text-right font-serif font-bold text-md">
                  Email
                </Label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  className="md:col-span-3 rounded-lg border-gray-300"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 md:items-center gap-2 md:gap-4">
                <Label htmlFor="occupation" className="text-left md:text-right font-serif font-bold text-md">
                  Occupation
                </Label>
                <Input
                  id="occupation"
                  name="occupation"
                  value={formState.occupation}
                  onChange={handleChange}
                  className="md:col-span-3 rounded-lg border-gray-300"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 items-start gap-2 md:gap-4">
                <Label htmlFor="organization" className="text-left md:text-right md:mt-3 font-serif font-bold text-md">
                  Organization
                </Label>
                <Textarea
                  id="organization"
                  name="organization"
                  value={formState.organization}
                  onChange={handleChange}
                  className="md:col-span-3 resize-none rounded-lg border-gray-300 min-h-[100px]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 md:items-center gap-2 md:gap-4">
                <Label htmlFor="contribution_amount" className="text-left md:text-right font-serif font-bold text-md leading-tight">
                  How much want to contribute ?
                </Label>
                <Input
                  id="contribution_amount"
                  name="contribution_amount"
                  value={formState.contribution_amount}
                  onChange={handleChange}
                  className="md:col-span-3 rounded-lg border-gray-300"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 md:items-center gap-2 md:gap-4">
                <Label htmlFor="currency" className="text-left md:text-right font-serif font-bold text-md">
                  Currency
                </Label>

                <Select
                  defaultValue={"INR"}
                  onValueChange={(value: CurrencyTypes) =>
                    setFormState((state) => ({ ...state, currency: value }))
                  }
                >
                  <SelectTrigger className="w-full md:col-span-3 rounded-lg border-gray-300">
                    <SelectValue placeholder="Select a currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="INR">Indian Rupees</SelectItem>
                      <SelectItem value="USD">US Dollars</SelectItem>
                      <SelectItem value="EUR">Euro</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="mt-4 flex justify-center h-14 relative">
                <Button 
                onClick={handleSubmit} 
                disabled={isSubmitting}
                className={`transition-all duration-500 ease-[cubic-bezier(0.5,1,0.89,1)] flex justify-center items-center bg-[#2e7d32] hover:bg-[#1b5e20] text-white absolute ${
                  isSubmitting 
                    ? "w-14 h-14 rounded-full p-0" 
                    : "w-full h-14 rounded-lg font-serif font-bold text-lg"
                }`}
                >
                {isSubmitting ? (
                    <svg className="w-8 h-8 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                    </svg>
                ) : (
                    "Submit"
                )}
                </Button>
            </div>
          </>
        ) : (
          // Success State UI perfectly centered
          <div className="flex flex-col items-center text-center relative mt-4">
            
            {/* The Floating Checkmark positioned exactly in the center over the top edge */}
            <div className="absolute left-1/2 -translate-x-1/2 -top-[90px] bg-[#68c671] w-[80px] h-[80px] rounded-full flex items-center justify-center shadow-lg border-[6px] border-white z-50">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="4" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 13l4 4L19 7"></path>
              </svg>
            </div>

            <h2 className="text-[28px] font-bold font-serif text-gray-800 mt-2 mb-2">Thank You!</h2>
            
            <div className="flex flex-col gap-1 text-gray-600 mb-8 px-4 text-[15px] font-medium">
              <p>Your details have been successfully submitted.</p>
              <p>Thanks! Our team will contact you soon...</p>
            </div>

            <Button 
              onClick={() => handleOpenChange(false)}
              className="bg-[#68c671] hover:bg-[#5bb463] text-white w-[90%] h-12 rounded-lg text-lg font-bold transition-colors shadow-sm"
            >
              OK
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}