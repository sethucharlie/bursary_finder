"use client";

import { useState, useEffect } from "react";
import { OpportunityCard } from "@/components/OpportunityCard"; // <--- Curly braces kept!
import { SearchBar } from "@/components/SearchBar";             // <--- Curly braces kept!
import { CategoryFilter } from "@/components/CategoryFilter";   // <--- Curly braces kept!
import {OnboardingModal, UserProfile } from "@/components/OnboardingModal"; // Default export for Modal
import { db } from "@/lib/firebase"; 
import { collection, getDocs } from "firebase/firestore";

// Define the shape of our data
interface Opportunity {
  id: string;
  title: string;
  company: string;
  type: string;
  location: string;
  closingDate: string;
  applicationLink?: string;
  fieldsOfStudy: string[];
  requirements?: string[];
}

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  // New States for Real Data
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = ["All", "Bursary", "Internship", "Graduate", "Vacation Work"];

  // --- NEW: Handle what happens when a user saves their profile ---
  const handleProfileSave = (profile: UserProfile) => {
    // If they selected "IT" or "Engineering", automatically search for that!
    if (profile.field && profile.field !== "Other") {
      setSearchTerm(profile.field);
    }
  };

  // 1. Fetch Data from Firebase
  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "opportunities"));
        
        // Map the database docs to our array
        const oppsList = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Opportunity[];

        setOpportunities(oppsList);
      } catch (error) {
        console.error("Error fetching opportunities:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunities();
  }, []);

  // 2. Filter Logic
  const filteredOpportunities = opportunities.filter((item) => {
    const term = searchTerm.toLowerCase();

    // Check strict fields (Title, Company, Location)
    const matchesBasic = 
      item.title.toLowerCase().includes(term) ||
      item.company.toLowerCase().includes(term) ||
      item.location.toLowerCase().includes(term);

    // Check the "Fields of Study" array
    const matchesCourse = item.fieldsOfStudy?.some(field => 
      field.toLowerCase().includes(term)
    ) || false;

    const matchesSearch = matchesBasic || matchesCourse;

    const matchesCategory = 
      selectedCategory === "All" || item.type === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white text-xl animate-pulse">Loading opportunities...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black p-8 font-sans">
      
      {/* --- NEW: The Modal lives here! --- */}
      <OnboardingModal onClose={() => {}} onSave={handleProfileSave} />

      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="text-center space-y-4 py-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Find Your <span className="text-blue-500">Opportunity</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Browse the latest bursaries, internships, and graduate programmes available in South Africa.
          </p>
        </div>

        {/* Search & Filter Section */}
        <div id="search-section" className="space-y-6 scroll-mt-24">         
          <SearchBar onSearch={setSearchTerm} />
          
          <CategoryFilter 
            categories={categories}
            activeCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOpportunities.map((opp) => (
            <OpportunityCard key={opp.id} data={opp} />
          ))}
        </div>

        {/* Empty State */}
        {filteredOpportunities.length === 0 && (
          <div className="text-center text-slate-500 py-20">
            <p className="text-xl">No opportunities found.</p>
            <button 
              onClick={() => {setSearchTerm(""); setSelectedCategory("All")}}
              className="mt-4 text-blue-400 hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}

      </div>
    </main>
  );
}