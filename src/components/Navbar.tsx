import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm py-4">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="inline-block">
          <Image 
            src="/418.png" 
            alt="Anhaus360 Logo" 
            width={350} 
            height={54} 
            className="w-[200px] sm:w-[280px] h-auto object-contain" 
            priority
          />
        </Link>
        <nav className="hidden md:flex space-x-8 text-sm font-semibold text-[#544E41]">
          <Link href="/property-owner" className="hover:text-[#205D38] transition-colors">Property Owner</Link>
          <Link href="/tenants" className="hover:text-[#205D38] transition-colors">Tenants</Link>
          <Link href="/listings" className="hover:text-[#205D38] transition-colors">Listings</Link>
        </nav>
        {/* Mobile menu button could go here */}
      </div>
    </header>
  );
}
