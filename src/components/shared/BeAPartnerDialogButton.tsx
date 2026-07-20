"use client";

import Button, { btnVariants } from "@/components/ui/custom-button";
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
import { ChangeEventHandler, ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { createDirectus, createItem, rest } from "@directus/sdk";
import { useToast } from "@/hooks/use-toast";
import { PhoneInputShadcnUi } from "../ui/phone-input";
import {
  checkValidationResult,
  isToastError,
  validate,
  ValidationRules,
} from "@/lib/validation";
import { useReCaptcha } from "next-recaptcha-v3";

type InitialStateType = {
  partnership_type: string | undefined;
  business_name: string;
  website: string;
  business_contact_number: string | undefined;
  business_contact_country: "India";
  business_contact_dial_code: "+91";
  business_email: string;
  business_pan: string;
  business_reg_no: string;
  business_reg_issuing_authority: string;
  business_gst: string;
  industry: string;
  city: string;
  state: string;
  zip_code: string;
  business_reg_address: string;
  executive_name: string;
  executive_email: string;
  executive_contact_number: string | undefined;
  executive_contact_dial_code: "+91";
  executive_contact_country: "India";
  designation: string;
};

const initialState: InitialStateType = {
  partnership_type: "",
  business_name: "",
  website: "",
  business_contact_number: "",
  business_contact_country: "India",
  business_contact_dial_code: "+91",
  business_email: "",
  business_pan: "",
  business_reg_no: "",
  business_reg_issuing_authority: "",
  business_gst: "",
  industry: "",
  city: "",
  state: "",
  zip_code: "",
  business_reg_address: "",
  executive_name: "",
  executive_email: "",
  executive_contact_number: "",
  executive_contact_dial_code: "+91",
  executive_contact_country: "India",
  designation: "",
};

const validationRules: ValidationRules = {
  partnership_type: {
    required: true,
  },
  business_name: {
    required: true,
  },
  website: {
    match: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/, // Basic URL format
  },
  business_contact_number: {
    required: true,
    match:
      /\+(9[976]\d|8[987530]\d|6[987]\d|5[90]\d|42\d|3[875]\d|2[98654321]\d|9[8543210]|8[6421]|6[6543210]|5[87654321]|4[987654310]|3[9643210]|2[70]|7|1)\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*(\d{1,2})$/,
  },
  business_contact_country: {
    required: true,
  },
  business_contact_dial_code: {
    required: true,
    match: /^\+[0-9]{1,4}$/, // Dial code format: + followed by up to 4 digits
  },
  business_email: {
    required: true,
    match:
      /^(?=[a-zA-Z0-9][a-zA-Z0-9@._%+-]{5,253}$)[a-zA-Z0-9._%+-]{1,64}@(?:(?=[a-zA-Z0-9-]{1,63}\.)[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*\.){1,8}[a-zA-Z]{2,63}$/, // Basic email format
  },
  business_pan: {
    match: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i, // PAN card format
  },
  business_reg_no: {
    required: true,
  },
  business_reg_issuing_authority: {
    required: true,
  },
  business_gst: {
    match: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{1}[Z]{1}[A-Z0-9]{1}$/i, // GSTIN format
  },
  industry: {
    required: true,
  },
  city: {
    required: true,
  },
  state: {
    required: true,
  },
  zip_code: {
    required: true,
    match: /^[0-9]{5,6}$/, // Zip code format for India (5 or 6 digits)
  },
  business_reg_address: {
    required: true,
  },
  executive_name: {
    required: true,
  },
  executive_email: {
    required: true,
    match:
      /^(?=[a-zA-Z0-9][a-zA-Z0-9@._%+-]{5,253}$)[a-zA-Z0-9._%+-]{1,64}@(?:(?=[a-zA-Z0-9-]{1,63}\.)[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*\.){1,8}[a-zA-Z]{2,63}$/, // Basic email format
  },
  executive_contact_number: {
    required: true,
    match:
      /\+(9[976]\d|8[987530]\d|6[987]\d|5[90]\d|42\d|3[875]\d|2[98654321]\d|9[8543210]|8[6421]|6[6543210]|5[87654321]|4[987654310]|3[9643210]|2[70]|7|1)\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*\d\W*(\d{1,2})$/, // 10-digit contact number
  },
  executive_contact_dial_code: {
    required: true,
    match: /^\+[0-9]{1,4}$/, // Dial code format: + followed by up to 4 digits
  },
  executive_contact_country: {
    required: true,
  },
  designation: {
    required: true,
  },
};

export default function BeAPartnerDialogButton({
  title,
  className,
  variant,
  defaultValue,
}: {
  title: string;
  className?: ComponentProps<"div">["className"];
  variant?: keyof typeof btnVariants;
  defaultValue?: string;
}) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [formState, setFormState] = useState<InitialStateType>({
    ...initialState,
    partnership_type: defaultValue,
  });
  const { executeRecaptcha } = useReCaptcha();

  const handleChange: ChangeEventHandler<HTMLInputElement> = (e) => {
    setFormState((st) => ({ ...st, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!executeRecaptcha) {
      console.error("Execute reCAPTCHA is not ready");
      return;
    }

    const token = await executeRecaptcha("become_partner");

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
      await client.request(createItem("partnership_requests", formState));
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
    } finally {
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={variant} className={twMerge(className)}>
          {title}
        </Button>
      </DialogTrigger>
      <DialogContent className="w-full max-md:px-2 md:w-[60%] overflow-y-scroll h-[calc(100vh-4rem)]">
        <DialogHeader>
          <DialogTitle className={className}>{title}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="partnership_type" className="text-right col-span-2">
              Partnership type
            </Label>

            <Select
              defaultValue={defaultValue}
              onValueChange={(value) =>
                setFormState((st) => ({ ...st, partnership_type: value }))
              }
            >
              <SelectTrigger className="md:w-full col-span-3">
                <SelectValue placeholder="Select a partnership type" />
              </SelectTrigger>
              <SelectContent className=" w-full">
                <SelectGroup>
                  {/* <SelectLabel>Fruits</SelectLabel> */}
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="solution">Solution</SelectItem>
                  <SelectItem value="creative">Creative</SelectItem>
                  <SelectItem value="academic">Academic</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="business_name" className="text-right col-span-2">
              Business Name
            </Label>
            <Input
              id="business_name"
              name="business_name"
              className="col-span-3"
              value={formState.business_name}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="website" className="text-right col-span-2">
              Website
            </Label>
            <Input
              id="website"
              name="website"
              className="col-span-3"
              value={formState.website}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label
              htmlFor="business_contact_number"
              className="text-right col-span-2"
            >
              Business Contact Number
            </Label>
            <PhoneInputShadcnUi
              value={formState.business_contact_number}
              onChange={(val) =>
                setFormState((state) => ({
                  ...state,
                  business_contact_number: val,
                }))
              }
              countryChangeDisabled
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="business_email" className="text-right col-span-2">
              Business Email
            </Label>
            <Input
              type="email"
              id="business_email"
              name="business_email"
              className="col-span-3"
              value={formState.business_email}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="business_pan" className="text-right col-span-2">
              Business PAN
            </Label>
            <Input
              id="business_pan"
              name="business_pan"
              className="col-span-3 uppercase"
              value={formState.business_pan}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="business_reg_no" className="text-right col-span-2">
              Business Registration Number
            </Label>
            <Input
              id="business_reg_no"
              name="business_reg_no"
              className="col-span-3"
              value={formState.business_reg_no}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label
              htmlFor="business_reg_issuing_authority"
              className="text-right col-span-2"
            >
              Business Registration Issuing Authority
            </Label>
            <Input
              id="business_reg_issuing_authority"
              name="business_reg_issuing_authority"
              className="col-span-3"
              value={formState.business_reg_issuing_authority}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="business_gst" className="text-right col-span-2">
              Business GST Number
            </Label>
            <Input
              id="business_gst"
              name="business_gst"
              className="col-span-3 uppercase"
              value={formState.business_gst}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="industry" className="text-right col-span-2">
              Industry
            </Label>
            <Input
              id="industry"
              name="industry"
              className="col-span-3"
              value={formState.industry}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="city" className="text-right col-span-2">
              City
            </Label>
            <Input
              id="city"
              name="city"
              className="col-span-3"
              value={formState.city}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="state" className="text-right col-span-2">
              State
            </Label>
            <Input
              id="state"
              name="state"
              className="col-span-3"
              value={formState.state}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="zip_code" className="text-right col-span-2">
              ZIP Code
            </Label>
            <Input
              id="zip_code"
              name="zip_code"
              className="col-span-3"
              value={formState.zip_code}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label
              htmlFor="business_reg_address"
              className="text-right col-span-2"
            >
              Business Registration Address
            </Label>
            <Input
              id="business_reg_address"
              name="business_reg_address"
              className="col-span-3"
              value={formState.business_reg_address}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="executive_name" className="text-right col-span-2">
              Executive Person Name
            </Label>
            <Input
              id="executive_name"
              name="executive_name"
              className="col-span-3"
              value={formState.executive_name}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="designation" className="text-right col-span-2">
              Designation
            </Label>
            <Input
              id="designation"
              name="designation"
              className="col-span-3"
              value={formState.designation}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label htmlFor="executive_email" className="text-right col-span-2">
              Executive Email
            </Label>
            <Input
              id="executive_email"
              name="executive_email"
              className="col-span-3"
              value={formState.executive_email}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-5 items-center gap-4">
            <Label
              htmlFor="executive_contact_number"
              className="text-right col-span-2"
            >
              Executive Contact Number
            </Label>
            <PhoneInputShadcnUi
              value={formState.executive_contact_number}
              onChange={(val) =>
                setFormState((state) => ({
                  ...state,
                  executive_contact_number: val,
                }))
              }
              countryChangeDisabled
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
