import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-white">
      {/* Split Hero Section */}
      <section className="relative w-full h-[90vh] min-h-[600px] flex flex-col md:flex-row">
        
        {/* Left Side - Owner */}
        <div className="relative w-full md:w-1/2 h-1/2 md:h-full group cursor-pointer overflow-hidden">
          <Image 
            src="/hero_modern.png" 
            alt="Property Management for Owners" 
            fill 
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-[#205D38]/80 transition-colors duration-500 group-hover:bg-[#205D38]/70"></div>
          
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-8 text-white z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-wide drop-shadow-md">I am a Property Owner</h2>
            <p className="text-lg md:text-xl font-medium max-w-md opacity-90 mb-8 drop-shadow">
              We handle the heavy lifting. Maximize your investment and eliminate the day-to-day stress of rental ownership.
            </p>
            <Link 
              href="/property-owner" 
              className="bg-white text-[#205D38] font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-colors shadow-lg"
            >
              Explore Owner Services
            </Link>
          </div>
        </div>

        {/* Right Side - Tenant */}
        <div className="relative w-full md:w-1/2 h-1/2 md:h-full group cursor-pointer overflow-hidden">
          <Image 
            src="/tenant_modern.png" 
            alt="Better Living for Tenants" 
            fill 
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-[#544E41]/80 transition-colors duration-500 group-hover:bg-[#544E41]/70"></div>
          
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-8 text-white z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-wide drop-shadow-md">I am a Tenant</h2>
            <p className="text-lg md:text-xl font-medium max-w-md opacity-90 mb-8 drop-shadow">
              Experience responsive support, clear communication, and well-maintained properties you can proudly call home.
            </p>
            <Link 
              href="/tenants" 
              className="bg-white text-[#544E41] font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-colors shadow-lg"
            >
              Tenant Resources
            </Link>
          </div>
        </div>

      </section>

      {/* Featured Value Prop */}
      <section className="py-24 max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#205D38] mb-6">Property Management Built for Success</h2>
        <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          Anhaus360 provides a 360-degree vision encompassing both top-level property management standards for investors and a customer-centric experience for the users of the properties we manage.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-50 p-8 rounded-2xl border-t-4 border-[#71D34B] shadow-sm">
            <div className="w-16 h-16 bg-[#205D38]/10 rounded-full flex items-center justify-center mx-auto mb-6">
               <svg className="w-8 h-8 text-[#205D38]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </div>
            <h3 className="text-xl font-bold text-[#544E41] mb-3">Property Management</h3>
            <p className="text-gray-600">Full-service oversight. We handle leasing, payments, repairs, and compliance so you stay in control.</p>
          </div>
          
          <div className="bg-gray-50 p-8 rounded-2xl border-t-4 border-[#71D34B] shadow-sm">
            <div className="w-16 h-16 bg-[#205D38]/10 rounded-full flex items-center justify-center mx-auto mb-6">
               <svg className="w-8 h-8 text-[#205D38]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            </div>
            <h3 className="text-xl font-bold text-[#544E41] mb-3">Relocations</h3>
            <p className="text-gray-600">Seamless transition services designed to help you settle into your new community with ease.</p>
          </div>
          
          <div className="bg-gray-50 p-8 rounded-2xl border-t-4 border-[#71D34B] shadow-sm">
            <div className="w-16 h-16 bg-[#205D38]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-[#205D38]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
            </div>
            <h3 className="text-xl font-bold text-[#544E41] mb-3">Corporate Rentals</h3>
            <p className="text-gray-600">High-quality, fully managed properties tailored for executives and short-term corporate needs.</p>
          </div>
        </div>
      </section>

      {/* View Listings Banner */}
      <section className="bg-[#205D38] py-16 text-center text-white px-4">
        <h2 className="text-3xl font-bold mb-6">Looking for your next home?</h2>
        <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">Explore our available properties and find the perfect space tailored to your lifestyle.</p>
        <Link 
          href="/listings" 
          className="inline-block bg-[#71D34B] text-[#205D38] font-bold py-4 px-10 rounded-full hover:bg-white hover:text-[#205D38] transition-all shadow-lg transform hover:-translate-y-1"
        >
          View Available Listings
        </Link>
      </section>
    </div>
  );
}
