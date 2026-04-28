import Image from "next/image";
import ContactForm from "@/components/ContactForm";

export default function PropertyOwnerPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[400px] flex flex-col justify-center items-center text-center">
        <Image 
          src="/owner_modern.png" 
          alt="Property Management for Owners" 
          fill 
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-wide drop-shadow-md">For Property Owners</h1>
          <p className="text-xl md:text-2xl font-medium max-w-3xl mx-auto drop-shadow-md opacity-90">
            Professional, hands-on management designed to save time, protect returns, and reduce risk.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="py-20 max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 bg-white text-[#544E41] p-10 rounded-2xl shadow-xl border-t-4 border-[#205D38] relative -mt-32 z-20">
          <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-[1px] bg-gray-200"></div>
          <div>
            <div className="flex items-center mb-4">
               <div className="w-10 h-10 rounded-full bg-[#71D34B]/20 flex items-center justify-center mr-4">
                 <span className="text-[#205D38] font-bold">M</span>
               </div>
               <h3 className="text-2xl font-bold text-[#205D38]">Our Mission</h3>
            </div>
            <p className="text-lg leading-relaxed font-medium text-gray-600">
              To provide peace of mind and comfort to real estate investors by managing their real estate assets.
            </p>
          </div>
          <div>
            <div className="flex items-center mb-4">
               <div className="w-10 h-10 rounded-full bg-[#71D34B]/20 flex items-center justify-center mr-4">
                 <span className="text-[#205D38] font-bold">V</span>
               </div>
               <h3 className="text-2xl font-bold text-[#205D38]">Our Vision</h3>
            </div>
            <p className="text-lg leading-relaxed font-medium text-gray-600">
              Our 360 vision encompasses both top-level property management standards and a customer-centric experience for users of properties we manage.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are - The Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-[#205D38] mb-16">The Team Behind Anhaus360</h2>
          <div className="grid md:grid-cols-2 gap-16 relative">
            {/* Carlos */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
              <div className="w-48 h-48 relative mb-8 rounded-full overflow-hidden border-4 border-[#205D38]/10">
                <Image src="/437.png" alt="Carlos A. Barreto" fill className="object-cover" />
              </div>
              <h3 className="text-3xl font-bold text-[#544E41] mb-2">Carlos A. Barreto</h3>
              <p className="text-sm font-bold text-[#71D34B] uppercase tracking-wider mb-6">Co-Founder</p>
              <p className="text-gray-600 leading-relaxed text-center mb-8">
                I have dedicated over 20 years of my life to enrich the customer service experience in the luxury management world, working across many different demographics to drive passionate teams that thrived on what they love to do. My passion for design and real-estate brought me to this dream opportunity where we connect with the community by taking care of one of their most important assets.
              </p>
              <div className="mt-auto flex flex-col items-center gap-3 w-full">
                <a href="mailto:carlos@anhaus360.ca" className="w-full text-center py-3 border border-[#205D38] text-[#205D38] rounded-full hover:bg-[#205D38] hover:text-white transition-colors font-semibold">
                  carlos@anhaus360.ca
                </a>
                <a href="tel:+16472095984" className="w-full text-center py-3 bg-[#205D38] text-white rounded-full hover:bg-[#154226] transition-colors font-semibold">
                  (647) 209-5984
                </a>
              </div>
            </div>

            {/* Hernando */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
              <div className="w-48 h-48 relative mb-8 rounded-full overflow-hidden border-4 border-[#205D38]/10">
                <Image src="/438.png" alt="Hernando Trujillo" fill className="object-cover" />
              </div>
              <h3 className="text-3xl font-bold text-[#544E41] mb-2">Hernando Trujillo</h3>
              <p className="text-sm font-bold text-[#71D34B] uppercase tracking-wider mb-6">Co-Founder</p>
              <p className="text-gray-600 leading-relaxed text-center mb-8">
                Real Estate has been my passion for the last five years of my life, along the way I’ve been fortunate to meet people and connect with families of different backgrounds at different stages of their homeownership journey. Coming from contribution has been the driving force of my career and encompasses my day to day approach towards my clients and business.
              </p>
              <div className="mt-auto flex flex-col items-center gap-3 w-full">
                <a href="mailto:hernando@anhaus360.ca" className="w-full text-center py-3 border border-[#205D38] text-[#205D38] rounded-full hover:bg-[#205D38] hover:text-white transition-colors font-semibold">
                  hernando@anhaus360.ca
                </a>
                <a href="tel:+16477075139" className="w-full text-center py-3 bg-[#205D38] text-white rounded-full hover:bg-[#154226] transition-colors font-semibold">
                  (647) 707-5139
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white text-[#544E41]">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#205D38] mb-4">Ready to simplify ownership?</h2>
            <p className="text-xl text-gray-600">Get in touch with us to discuss how we can manage your property.</p>
          </div>
          <div className="bg-gray-50 p-8 md:p-12 rounded-3xl shadow-lg border-t-4 border-[#71D34B]">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
