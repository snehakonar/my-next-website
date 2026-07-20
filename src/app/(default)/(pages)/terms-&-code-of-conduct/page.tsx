import BecomeAPartOfCommunitySection from "@/components/shared/BeconeAPartOfCommunitySection";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Volunteer & Member Terms | Labandhar Annapurna Welfare Association",
  description: "Terms and Code of Conduct for volunteers and members of the Labandhar Annapurna Welfare Association.",
};

export default function VolunteerTermsPage() {
  return (
    <div>
      <section className="py-16 px-6 md:px-4">
        <div className="w-full md:w-container md:mx-auto">
          
          {/* Header Section */}
          <div className="text-center flex flex-col gap-6 border-b border-300 pb-10">
            <h1 className="text-[32px] font-bold">Volunteer / Member Terms & Code of Conduct</h1>
            <div className="space-y-2">
              <p className="text-[20px] font-semibold">Labandhar Annapurna Welfare Association (lawango.org)</p>
              <p className="text-gray-600">Effective Date: 24th March 2026</p>
            </div>
          </div>

          {/* Content Section */}
          <div className="mt-10 flex flex-col gap-10 text-gray-800">
            
            {/* 1. Introduction */}
            <div className="space-y-4">
              <h2 className="text-[24px] font-semibold">1. Introduction</h2>
              <p>These Terms apply to individuals and organizations who:</p>
              <ul className="list-disc list-inside pl-4 space-y-1">
                <li>Apply as members</li>
                <li>Volunteer in activities</li>
                <li>Collaborate with the Association</li>
              </ul>
            </div>

            {/* 2. Membership and Collaboration */}
            <div className="space-y-4">
              <h2 className="text-[24px] font-semibold">2. Membership and Collaboration</h2>
              
              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                  <h3 className="font-bold text-lg mb-2">Individuals</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>May apply via the membership form</li>
                    <li>Can participate in awareness programs and initiatives</li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                  <h3 className="font-bold text-lg mb-2">Organizations</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>May collaborate on projects, campaigns, or events</li>
                    <li>Partnerships are subject to approval</li>
                  </ul>
                </div>
              </div>
              <p className="font-medium text-gray-600 italic mt-2">Note: Submission does NOT guarantee acceptance.</p>
            </div>

            {/* 3. Code of Conduct & 4. Prohibited Behavior */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h2 className="text-[24px] font-semibold">3. Code of Conduct</h2>
                <p>All members and collaborators must:</p>
                <ul className="list-disc list-inside pl-4 space-y-1">
                  <li>Respect nature, wildlife, and local communities</li>
                  <li>Act ethically and responsibly</li>
                  <li>Promote environmental awareness truthfully</li>
                  <li>Follow all applicable laws</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h2 className="text-[24px] font-semibold text-red-600">4. Prohibited Behavior</h2>
                <p>Members must NOT:</p>
                <ul className="list-disc list-inside pl-4 space-y-1">
                  <li>Engage in illegal or harmful activities</li>
                  <li>Misrepresent the Association</li>
                  <li>Use affiliation for personal or commercial gain without permission</li>
                  <li>Disrupt events or activities</li>
                </ul>
              </div>
            </div>

            {/* 5. Responsibilities & 6. Intellectual Property */}
            <div className="space-y-4">
              <h2 className="text-[24px] font-semibold">5. Responsibilities</h2>
              <p>Members and volunteers agree to provide accurate information, follow guidelines during activities, and maintain respectful conduct at all times.</p>
              
              <h2 className="text-[24px] font-semibold pt-4">6. Intellectual Property</h2>
              <p>Any content created during activities may be used by the Association. Members must not misuse official materials or branding.</p>
            </div>

            {/* 7. No Employment & 8. Termination */}
            <div className="space-y-4">
              <h2 className="text-[24px] font-semibold">7. No Employment Relationship</h2>
              <p>Participation is strictly voluntary and does NOT create an employment relationship or legal partnership.</p>

              <h2 className="text-[24px] font-semibold pt-4">8. Termination of Membership</h2>
              <p>We reserve the right to remove or suspend members, or reject applications, for violations of these terms.</p>
            </div>

            {/* 9. Liability & 10. Changes */}
            <div className="space-y-4">
              <h2 className="text-[24px] font-semibold">9. Liability</h2>
              <p>Participants are responsible for their own actions. The Association is not liable for personal injury (unless required by law) or any loss or damage incurred during participation.</p>
              
              <h2 className="text-[24px] font-semibold pt-4">10. Changes to Terms</h2>
              <p>We may update these terms at any time. Continued participation implies acceptance of any changes.</p>
            </div>

            {/* 11. Contact */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 space-y-4 mt-4">
              <h2 className="text-[24px] font-semibold">11. Contact Information</h2>
              <p>
                Organization: Labandhar Annapurna Welfare Association<br />
                Website: <Link href="https://lawango.org" className="underline">lawango.org</Link><br />
                Email: {" "}
                <Link href="mailto:contact@lawango.org" className="text-cc-secondary underline">contact@lawango.org</Link>, {" "}
                <Link href="mailto:laanweas2021@gmail.com" className="text-cc-secondary underline">laanweas2021@gmail.com</Link>
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Assuming you have this shared component available */}
      {/* <BecomeAPartOfCommunitySection /> */}
    </div>
  );
}