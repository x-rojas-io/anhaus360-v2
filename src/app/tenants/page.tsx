import Image from "next/image";
import ContactForm from "@/components/ContactForm";

export default function TenantsPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] min-h-[300px] flex flex-col justify-center items-center text-center">
        <div className="absolute inset-0 bg-[#205D38]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-wide">For Tenants</h1>
          <p className="text-xl font-medium max-w-2xl mx-auto opacity-90">
            Responsive support, clear communication, and well-maintained properties you can proudly call home.
          </p>
        </div>
      </section>

      {/* Tenant Resources */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#544E41] mb-6">Welcome Home</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We know that a great rental experience starts with a great management team. We prioritize your comfort and ensure our properties are maintained to the highest standards.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-gray-700 font-medium">
                <span className="w-6 h-6 rounded-full bg-[#71D34B] flex items-center justify-center text-white mr-3">✓</span>
                24/7 Support and Maintenance
              </li>
              <li className="flex items-center text-gray-700 font-medium">
                <span className="w-6 h-6 rounded-full bg-[#71D34B] flex items-center justify-center text-white mr-3">✓</span>
                Easy Online Portals for Rent and Requests
              </li>
              <li className="flex items-center text-gray-700 font-medium">
                <span className="w-6 h-6 rounded-full bg-[#71D34B] flex items-center justify-center text-white mr-3">✓</span>
                Clear, transparent communication
              </li>
            </ul>
            
            <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-[#205D38]">
              <h3 className="text-xl font-bold text-[#205D38] mb-2">Resident Portal</h3>
              <p className="text-sm text-gray-600 mb-4">Pay rent, submit maintenance requests, and view your lease documents all in one place.</p>
              <a 
                href="https://anhaus360.managebuilding.com/Resident/portal/login" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-[#205D38] text-white font-bold py-3 px-8 rounded-full hover:bg-[#154226] transition-colors"
              >
                Login to Portal
              </a>
            </div>
          </div>
          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image src="/tenant_modern.png" alt="Happy Tenants" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Support Form */}
      <section className="py-24 bg-gray-50 text-[#544E41]">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#205D38] mb-4">Need Assistance?</h2>
            <p className="text-xl text-gray-600">If you have questions before applying or need general support, send us a message.</p>
          </div>
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-md border-t-4 border-[#71D34B]">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
