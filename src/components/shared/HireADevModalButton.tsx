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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Textarea } from "../ui/textarea";
import { createDirectus, rest, createItem } from "@directus/sdk";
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
  email: string;
  whatsapp_number: string | undefined;
  whatsapp_country: string;
  whatsapp_dial_code: string;
  contact_number: string | undefined;
  contact_country: string;
  contact_dial_code: string;
  service_type: string;
  project_brief: string;
  required_developer_count: string;
  expected_technologies: string;
  budget: string;
  currency: CurrencyTypes;
};

const initialState: InitialStateType = {
  full_name: "",
  whatsapp_number: "",
  whatsapp_country: "India",
  whatsapp_dial_code: "+91",
  email: "",
  contact_number: "",
  contact_country: "India",
  contact_dial_code: "+91",
  service_type: "",
  project_brief: "",
  required_developer_count: "",
  expected_technologies: "",
  budget: "",
  currency: "INR",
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
  whatsapp_country: {
    required: true, // Country name for WhatsApp is required
  },
  whatsapp_dial_code: {
    required: true, // WhatsApp dial code is required
    match: /^\+[0-9]{1,4}$/, // Dial code format: + followed by up to 4 digits
  },
  email: {
    required: true, // Email is required
    match:
      /^(?=[a-zA-Z0-9][a-zA-Z0-9@._%+-]{5,253}$)[a-zA-Z0-9._%+-]{1,64}@(?:(?=[a-zA-Z0-9-]{1,63}\.)[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*\.){1,8}[a-zA-Z]{2,63}$/, // Basic email format
  },
  contact_number: {
    required: true, // Contact number is required
    match:
      /\+(9[976]\d|8[987530]\d|6[987]\d|5[90]\d|42\d|3[875]\d|2[98654321]\d|9[8543210]|8[6421]|6[6543210]|5[87654321]|4[987654310]|3[9643210]|2[70]|7|1)\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*(\d{1,2})$/, // 10-digit contact number
  },
  contact_country: {
    required: true, // Contact country is required
  },
  contact_dial_code: {
    required: true, // Contact dial code is required
    match: /^\+[0-9]{1,4}$/, // Dial code format: + followed by up to 4 digits
  },
  service_type: {
    required: true, // Service type is required
  },
  project_brief: {
    required: true, // Project brief is required
    custom: (value: string) => {
      if (value.length < 10) {
        return "project_brief must be at least 10 characters";
      }
      return true;
    },
  },
  required_developer_count: {
    required: true, // Required developer count is required
    match: /^[0-9]+$/, // Must be a number
  },
  expected_technologies: {
    required: true, // Expected technologies is required
  },
  budget: {
    required: true, // Budget is required
    match: /^[0-9]+(\.[0-9]{1,2})?$/, // Must be a number with up to two decimal places
  },
  currency: {
    required: true, // Currency is required
    match: /^[A-Z]{3}$/, // Must be a valid currency code like "INR", "USD", etc.
  },
};

export default function HireADevModalButton({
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

    const token = await executeRecaptcha("hire_a_dev");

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
      await client.request(createItem("hire_requests", formState));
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
          <DialogTitle>Hire Developer</DialogTitle>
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
                  whatsapp_country: val.label,
                  whatsapp_dial_code: val.indicatif,
                }))
              }
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="contact_number" className="text-right">
              Contact Number
            </Label>
            <PhoneInputShadcnUi
              value={formState.contact_number}
              onChange={(val) =>
                setFormState((state) => ({ ...state, contact_number: val }))
              }
              onLocationChange={(val) =>
                setFormState((state) => ({
                  ...state,
                  contact_country: val.label,
                  contact_dial_code: val.indicatif,
                }))
              }
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              Email
            </Label>
            <Input
              type="email"
              id="email"
              name="email"
              value={formState.email}
              onChange={handleChange}
              className="col-span-3"
            />
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="project_brief" className="text-right">
              Project Brief
            </Label>
            <Textarea
              id="project_brief"
              name="project_brief"
              value={formState.project_brief}
              onChange={handleChange}
              className="col-span-3 resize-none"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="expected_technologies" className="text-right">
              Expected Technologies
            </Label>
            <Input
              id="expected_technologies"
              name="expected_technologies"
              value={formState.expected_technologies}
              onChange={handleChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="service_type" className="text-right">
              Service Type
            </Label>
            <Input
              id="service_type"
              name="service_type"
              value={formState.service_type}
              onChange={handleChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="budget" className="text-right">
              Estimated Budget
            </Label>
            <Input
              id="budget"
              name="budget"
              value={formState.budget}
              onChange={handleChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="required_developer_count" className="text-right">
              Required Developer Count
            </Label>
            <Input
              id="required_developer_count"
              name="required_developer_count"
              value={formState.required_developer_count}
              onChange={handleChange}
              className="col-span-3"
            />
          </div>

          {/* <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="service_type" className="text-right">
              Service Type
            </Label>

            <Select
              defaultValue={"INR"}
              onValueChange={(value) =>
                setFormState((state) => ({ ...state, currency: value }))
              }>
              <SelectTrigger className="w-full col-span-3">
                <SelectValue placeholder="Select a currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="solo">Solo Experts</SelectItem>
                  <SelectItem value="squad">Dev Squads</SelectItem>
                  <SelectItem value="cloud_architects">Cloud Architects</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div> */}

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="currency" className="text-right">
              Currency
            </Label>

            <Select
              defaultValue={"INR"}
              onValueChange={(value: CurrencyTypes) =>
                setFormState((state) => ({ ...state, currency: value }))
              }
            >
              <SelectTrigger className="w-full col-span-3">
                <SelectValue placeholder="Select a currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {/* <SelectLabel>Fruits</SelectLabel> */}
                  <SelectItem value="INR">Indian Rupees</SelectItem>
                  <SelectItem value="USD">US Dollars</SelectItem>
                  <SelectItem value="EUR">Euro</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit}>Submit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
