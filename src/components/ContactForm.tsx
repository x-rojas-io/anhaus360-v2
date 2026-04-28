"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const message = formData.get("message") as string;

    const { error: sbError } = await supabase
      .from("contact_messages")
      .insert([{ name, email, phone, message }]);

    if (sbError) {
      console.error(sbError);
      setError("There was an error sending your message. Please try again or use the contact links above.");
    } else {
      setSuccess(true);
      (e.target as HTMLFormElement).reset();
    }
    
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {success && (
        <div className="p-4 bg-green-100 text-green-800 rounded-md">
          Thank you for reaching out! We have received your message and will get back to you shortly.
        </div>
      )}
      {error && (
        <div className="p-4 bg-red-100 text-red-800 rounded-md">
          {error}
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold mb-1">Name *</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            required 
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#71D34B]"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold mb-1">Email *</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            required 
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#71D34B]"
          />
        </div>
      </div>
      
      <div>
        <label htmlFor="phone" className="block text-sm font-semibold mb-1">Phone</label>
        <input 
          type="tel" 
          id="phone" 
          name="phone" 
          className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#71D34B]"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold mb-1">Message *</label>
        <textarea 
          id="message" 
          name="message" 
          required 
          rows={5}
          className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#71D34B]"
        ></textarea>
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className="mt-4 bg-[#205D38] text-white font-bold py-3 px-6 rounded-md hover:bg-[#1a4a2d] transition-colors disabled:opacity-50"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
