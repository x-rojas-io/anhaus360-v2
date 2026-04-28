import Link from "next/link";

export default function ListingsPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white py-16 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-[#205D38] mb-4">Available Properties</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find your next home from our curated selection of managed properties.
          </p>
        </div>
      </div>

      {/* Listings Grid Placeholder */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Placeholder Card 1 */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="h-64 bg-gray-200 relative">
              <div className="absolute top-4 left-4 bg-[#71D34B] text-white text-xs font-bold px-3 py-1 rounded-full">Available</div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-[#544E41] mb-2">$2,500 <span className="text-sm font-normal text-gray-500">/ month</span></h3>
              <p className="text-lg font-semibold text-gray-800 mb-1">Luxury Downtown Condo</p>
              <p className="text-sm text-gray-500 mb-4">123 Example Street, Toronto, ON</p>
              <div className="flex gap-4 text-sm text-gray-600 mb-6">
                <span>🛏 2 Beds</span>
                <span>🛁 2 Baths</span>
              </div>
              <Link href="/contact" className="block w-full text-center bg-gray-50 border border-gray-200 text-[#205D38] font-bold py-3 rounded-xl hover:bg-[#205D38] hover:text-white hover:border-[#205D38] transition-colors">
                Inquire Now
              </Link>
            </div>
          </div>

          {/* Placeholder Card 2 */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="h-64 bg-gray-200 relative">
               <div className="absolute top-4 left-4 bg-gray-800 text-white text-xs font-bold px-3 py-1 rounded-full">Rented</div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-[#544E41] mb-2">$1,900 <span className="text-sm font-normal text-gray-500">/ month</span></h3>
              <p className="text-lg font-semibold text-gray-800 mb-1">Modern Suburb Apartment</p>
              <p className="text-sm text-gray-500 mb-4">456 Suburbia Lane, Mississauga, ON</p>
              <div className="flex gap-4 text-sm text-gray-600 mb-6">
                <span>🛏 1 Bed</span>
                <span>🛁 1 Bath</span>
              </div>
              <button disabled className="block w-full text-center bg-gray-100 text-gray-400 font-bold py-3 rounded-xl cursor-not-allowed">
                Currently Rented
              </button>
            </div>
          </div>

        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-500">More listings coming soon. Connect with us if you have specific requirements.</p>
        </div>
      </div>
    </div>
  );
}
