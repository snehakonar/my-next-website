"use client";

import Button from "@/components/ui/custom-button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ReactNode, useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useReCaptcha } from "next-recaptcha-v3";
import Link from "next/link";
import { Loader2, CheckCircle2 } from "lucide-react";

type InitialStateType = {
  form_type: "individual" | "organization";
};

const initialState: InitialStateType = {
  form_type: "individual",
};

export default function RequestQuoteModalButton({
  children,
}: {
  children: ReactNode;
}) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [formState, setFormState] = useState<InitialStateType>(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // LOGIC TRACKERS
  const [isWaitingForReturn, setIsWaitingForReturn] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false); 
  
  // State to store the dynamically fetched CMS links
  const [cmsLinks, setCmsLinks] = useState({
    individual: "",
    organization: ""
  });
  
  const { executeRecaptcha } = useReCaptcha();

  // CHANGED: Now fetching the links directly from your unified Collaboration CTA endpoint
  useEffect(() => {
    if (open) {
      fetch("https://cms.lawango.org/api/collaboration-cta")
        .then((res) => res.json())
        .then((json) => {
          if (json?.data) {
            setCmsLinks({
              individual: json.data.individual_link || "",
              organization: json.data.organization_link || "",
            });
          }
        })
        .catch((error) => console.error("Error fetching form links:", error));
    }
  }, [open]);

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (!newOpen) {
      setTimeout(() => {
        setFormState(initialState);
        setIsWaitingForReturn(false);
        setIsSuccess(false);
        setIsSubmitting(false);
      }, 300); 
    }
  };

  const handleTabSwitch = (type: "individual" | "organization") => {
    setFormState({ form_type: type });
    setIsWaitingForReturn(false); 
  };

  const handleFormLinkClick = () => {
    setIsWaitingForReturn(true); 
  };

  const handleSubmit = async () => {
    if (!executeRecaptcha) {
      console.error("Execute reCAPTCHA is not ready");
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
          setIsWaitingForReturn(false);
          return;
        }
      }

      const strapiPayload = {
        form_type: formState.form_type,
        google_form_submitted: true, 
      };

      const strapiResponse = await fetch("https://cms.lawango.org/api/request-quotes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ data: strapiPayload }),
      });

      if (!strapiResponse.ok) {
        throw new Error("Failed to save to CMS");
      }

      setIsSuccess(true);
      setIsWaitingForReturn(false);

    } catch (error) {
      console.error("Submission Error:", error);
      toast({
        variant: "destructive",
        title: "Something went wrong!",
        description: "Please try again later",
      });
      setIsWaitingForReturn(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleTabFocus = () => {
      if (isWaitingForReturn && !isSubmitting && !isSuccess) {
        handleSubmit();
      }
    };

    window.addEventListener("focus", handleTabFocus);
    
    return () => {
      window.removeEventListener("focus", handleTabFocus);
    };
  }, [isWaitingForReturn, isSubmitting, isSuccess, cmsLinks]); 

  // Get the correct dynamic link based on the selected tab
  const currentLink = formState.form_type === "individual" ? cmsLinks.individual : cmsLinks.organization;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="w-full max-md:px-4 md:w-[50%] max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold mb-2">
            {isSuccess ? "Collaboration Request" : "Collaborate With Us"}
          </DialogTitle>
        </DialogHeader>
        
        {isSuccess ? (
          <div className="flex flex-col items-center justify-center py-12 px-4 bg-[#f8fdf8] rounded-lg border border-green-200 text-center my-4 animate-in zoom-in-95 duration-500">
            <CheckCircle2 className="w-20 h-20 text-[#2e7d32] mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Successfully Submitted!</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-sm leading-relaxed">
              Thank you for applying. We have received your information and will be in touch with you shortly.
            </p>
            <Button 
              onClick={() => handleOpenChange(false)} 
              className="px-10 py-6 text-lg bg-[#2e7d32] hover:bg-[#1b5e20] text-white shadow-lg"
            >
              Close Window
            </Button>
          </div>
        ) : 

        isWaitingForReturn || isSubmitting ? (
          <div className="flex flex-col items-center justify-center py-16 px-4 bg-[#f8fdf8] rounded-lg border border-green-200 text-center my-4 animate-in fade-in duration-500">
            <Loader2 className="w-12 h-12 text-[#2e7d32] animate-spin mb-4" />
            <p className="text-2xl font-bold text-gray-800 mb-2">
              {isSubmitting ? "Finalizing Submission..." : "Waiting for you..."}
            </p>
            <p className="text-md text-gray-600 max-w-md leading-relaxed">
              {isSubmitting 
                ? "Securing your request and confirming with the server." 
                : "Please complete the form in the new tab. This window will automatically complete when you return!"}
            </p>
          </div>
        ) : 

        (
          <>
            <div className="flex gap-4 border-b pb-4 mb-6 mt-2">
                <button
                    onClick={() => handleTabSwitch("individual")}
                    className={`flex-1 py-3 font-medium rounded-md transition-colors ${
                        formState.form_type === "individual" 
                        ? "bg-[#FFB300] text-black shadow-md" 
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                >
                    Individuals
                </button>
                <button
                    onClick={() => handleTabSwitch("organization")}
                    className={`flex-1 py-3 font-medium rounded-md transition-colors ${
                        formState.form_type === "organization" 
                        ? "bg-[#FFB300] text-black shadow-md" 
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                >
                    Organizations
                </button>
            </div>

            <div className="flex flex-col items-center justify-center py-12 px-4 bg-gray-50 rounded-lg border border-gray-200 text-center mb-2">
              <p className="text-xl font-bold text-gray-800 mb-2">
                Application Form
              </p>
              <p className="text-sm text-gray-500 mb-8 max-w-md">
                To proceed with your collaboration request, please fill out the required details and upload your documents via our secure Google Form.
              </p>
              
              {currentLink ? (
                <Link 
                  href={currentLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={handleFormLinkClick} 
                >
                  <Button className="bg-[#2e7d32] hover:bg-[#1b5e20] text-white px-8 py-6 text-lg rounded-md shadow-lg transition-transform hover:-translate-y-1">
                    Open Google Form
                  </Button>
                </Link>
              ) : (
                <Button disabled className="bg-gray-400 text-white px-8 py-6 text-lg rounded-md shadow-lg flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" /> Loading Link...
                </Button>
              )}
            </div>
          </>
        )}

      </DialogContent>
    </Dialog>
  );
}