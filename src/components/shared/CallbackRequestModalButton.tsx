"use client";

import Button from "@/components/ui/custom-button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChangeEventHandler, ComponentProps, ReactNode, useState } from "react";
import { createDirectus, rest, createItem } from "@directus/sdk";
import { useToast } from "@/hooks/use-toast";
import { PhoneInputShadcnUi } from "../ui/phone-input";
import { DatePicker } from "../ui/date-picker";
import TimePickerDropdown from "../ui/time-picker-dropdown";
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
  scheduled_date: Date | undefined;
  scheduled_time: string;
};

const initialState: InitialStateType = {
  full_name: "",
  whatsapp_number: "",
  country_name: "India",
  dial_code: "+91",
  scheduled_date: undefined,
  scheduled_time: "10:00",
};

const validationRules: ValidationRules = {
  full_name: {
    required: true, // Full name is required
  },
  whatsapp_number: {
    required: true, // WhatsApp number is required
    match:
      /\+(9[976]\d|8[987530]\d|6[987]\d|5[90]\d|42\d|3[875]\d|2[98654321]\d|9[8543210]|8[6421]|6[6543210]|5[87654321]|4[987654310]|3[9643210]|2[70]|7|1)\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*(\d{1,2})$/, // 10-digit phone number validation
  },
  country_name: {
    required: true, // Country name is required
  },
  dial_code: {
    required: true, // Dial code is required
    match: /^\+[0-9]{1,4}$/, // Dial code format: + followed by up to 4 digits
  },
  scheduled_date: {
    required: true, // Date is required
    custom: (value) => {
      if (!value) return false;
      const today = new Date();
      if (value < today) {
        return "Scheduled date must be in the future";
      }
      return true;
    },
  },
  scheduled_time: {
    required: true, // Time is required
    match: /^([01]\d|2[0-3]):([0-5]\d)$/, // Validates time in HH:MM format (24-hour)
  },
};

export default function CallbackRequestModalButton({
  children,
}: {
  children: ReactNode;
  className?: ComponentProps<"div">["className"];
}) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [formState, setFormState] = useState(initialState);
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

    const token = await executeRecaptcha("callback_request");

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
      await client.request(createItem("callback_requests", formState));
      setFormState(initialState);
      setOpen(false);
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
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="w-full max-md:px-2 md:w-[60%] overflow-y-scroll">
        <DialogHeader>
          <DialogTitle>Request Callback</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="full_name" className="text-right">
              Full Name
            </Label>
            <Input
              id="full_name"
              value={formState.full_name}
              onChange={handleChange}
              name="full_name"
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="whatsapp_number" className="text-right">
              WhatsApp Number
            </Label>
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
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              Date
            </Label>
            <DatePicker
              value={formState.scheduled_date}
              onChange={(val) =>
                setFormState((state) => ({ ...state, scheduled_date: val }))
              }
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Time</Label>
            <TimePickerDropdown
              value={formState.scheduled_time}
              onChange={(val) =>
                setFormState((state) => ({ ...state, scheduled_time: val }))
              }
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit}>Submit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
