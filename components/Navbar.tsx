"use client";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="bg-slate-900/80 border-b border-slate-800 sticky top-0 z-50 backdrop-blur-md supports-[backdrop-filter]:bg-slate-900/60">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* --- LOGO SECTION --- */}
        <Link href="/" className="flex items-center gap-3 group">
          
          {/* The Real Image Logo */}
          <div className="relative w-10 h-10 group-hover:scale-110 transition-transform duration-300">
            <Image 
              src="/logo.png"
              alt="Bursary Finder Logo"
              fill
              className="object-contain"
            />
          </div>

          {/* The Text Name */}
          <div className="font-bold text-xl text-white leading-none">
            Bursary<span className="text-blue-500">Finder</span>
            <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-widest">South Africa</span>
          </div>
        </Link>
        
        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <Link href="/#search-section" className="hover:text-white transition-colors">Find Opportunities</Link>
          
          {/* 👇 UPDATED BUTTON: "My Profile" */}
          <button 
            onClick={() => {
               // This clears the "saved" status so the popup appears again!
               localStorage.removeItem("bursary_user_profile");
               sessionStorage.removeItem("bursary_skip_onboarding");
               window.location.href = "/"; // Reloads the page to trigger the modal
            }}
            className="bg-white text-slate-900 px-4 py-2 rounded-full font-bold hover:bg-blue-50 transition-colors"
          >
            My Profile
          </button>
        </div>

      </div>
    </nav>
  );
}