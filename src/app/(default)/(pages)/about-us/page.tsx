import { Metadata } from "next";
import AboutUsSection from "@/components/shared/AboutUsSection";
import Members from "@/components/shared/Members";
export const metadata: Metadata = {
  title: "About Us | Lawango",
};

export default function AboutUsPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      {/* This imports your entire About Us component 
        and renders it cleanly on the page 
      */}
      <AboutUsSection />
      <Members/>
    </main>
  );
}