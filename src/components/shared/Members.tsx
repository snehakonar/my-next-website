import Image from "next/image";

// Helper function to extract images from Strapi multiple media field
function getStrapiImages(item: any) {
  let imageUrls = ["/assets/Labandhar_logo.png"]; 
  if (item?.image) {
    if (Array.isArray(item.image) && item.image.length > 0) {
      imageUrls = item.image.map((img: any) => `https://cms.lawango.org${img.url}`);
    } else if (item.image.url) {
      imageUrls = [`https://cms.lawango.org${item.image.url}`];
    }
  }
  return imageUrls;
}

export default async function MembersSection() {
  let teamMembers: any[] = [];

  try {
    // Fetch members from the new Strapi endpoint
    const res = await fetch("https://cms.lawango.org/api/members-sections?populate=image&sort=id:asc", { cache: "no-store" });
    const json = await res.json();
    if (json?.data) {
      teamMembers = json.data;
    }
  } catch (error) {
    console.error("Error fetching members from Strapi:", error);
  }

  // To match the high-contrast segmented design: 
  // - Top (yellow bg) gets the first 3 members
  // - Bottom (black bg) gets the rest
  
  const topRowMembers = teamMembers.slice(0, 3);
  const bottomRowMembers = teamMembers.slice(3); 

  return (
    <main className="w-full min-h-screen bg-white">
      <section className="py-20 flex flex-col items-center">
        
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-sans font-bold text-[#263238] mb-16 text-center">
          Our Members
        </h2>
        
        <div className="w-full flex flex-col items-center">
          
          {/* Top Yellow Section - Profiles with black text */}
          {topRowMembers.length > 0 && (
            <div className="w-full bg-[#fac430] py-16 flex flex-col items-center">
              <div className="w-[90%] md:w-container flex flex-wrap justify-center gap-12 place-items-center">
                {topRowMembers.map((member: any) => {
                  const imageUrls = getStrapiImages(member);
                  return (
                    <div key={member.documentId || member.id} className="text-center flex flex-col items-center w-full max-w-[280px]">
                      <div className="relative aspect-square w-60 h-60 rounded-full overflow-hidden border-[8px] border-white shadow-xl mb-6">
                        <Image 
                          src={imageUrls[0]}
                          alt={member.name || "Team Member"} 
                          fill 
                          className="object-cover"
                        />
                      </div>
                      <p className="text-2xl font-bold font-sans text-[#263238] leading-tight">
                        {member.name}
                      </p>
                      <p className="text-lg font-sans text-[#263238] font-medium mt-1">
                        {member.role}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Bottom Black Section - Profiles with yellow text */}
          {bottomRowMembers.length > 0 && (
            <div className="w-full bg-[#fac430] py-16 flex flex-col items-center">
              <div className="w-[90%] md:w-container flex flex-wrap justify-center gap-12 place-items-center">
                {bottomRowMembers.map((member: any) => {
                  const imageUrls = getStrapiImages(member);
                  return (
                    <div key={member.documentId || member.id} className="text-center flex flex-col items-center w-full max-w-[280px]">
                      <div className="relative aspect-square w-60 h-60 rounded-full overflow-hidden border-[8px] border-white shadow-xl mb-6">
                        <Image 
                          src={imageUrls[0]}
                          alt={member.name || "Team Member"} 
                          fill 
                          className="object-cover"
                        />
                      </div>
                      <p className="text-2xl font-bold font-sans text-[#263238] leading-tight">
                        {member.name}
                      </p>
                      <p className="text-sm font-sans text-[#263238] font-bold mt-1 uppercase tracking-wide">
                        {member.role}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

        {/* Fallback if no members exist */}
        {teamMembers.length === 0 && (
          <div className="w-full text-center py-20 text-gray-500 text-xl font-sans">
            Team members will be added soon.
          </div>
        )}

      </section>
    </main>
  );
}