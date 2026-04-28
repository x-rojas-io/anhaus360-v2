import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#205D38] text-white py-12 text-center mt-auto">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <a href="https://anhaus360.managebuilding.com/Resident/portal/login" target="_blank" rel="noopener noreferrer" className="inline-block transition-transform hover:scale-105">
            <Image src="/529.png" alt="Resident Login" width={321} height={59} />
          </a>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-8 text-sm opacity-90">
          <a href="/property-owner" className="hover:text-[#71D34B] transition-colors">Property Owner</a>
          <a href="/tenants" className="hover:text-[#71D34B] transition-colors">Tenants</a>
          <a href="/listings" className="hover:text-[#71D34B] transition-colors">Listings</a>
        </div>
        <p className="text-sm opacity-80 mb-6">© {new Date().getFullYear()} Anhaus360 Property Management. All rights reserved.</p>
        <a href="http://www.dussan.com.co" target="_blank" rel="noopener noreferrer" className="inline-block opacity-60 hover:opacity-100 transition-opacity">
          <Image src="/483.jpg" alt="Developer" width={102} height={37} />
        </a>
      </div>
    </footer>
  );
}
