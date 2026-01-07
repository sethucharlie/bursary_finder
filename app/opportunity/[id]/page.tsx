"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

interface Opportunity {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  closingDate: string;
  applicationLink: string;
  fieldsOfStudy: string[];
  requirements: string[];
}

export default function OpportunityDetails() {
  const params = useParams();
  const router = useRouter();
  const [opportunity, setOpportunity] = useState<Opportunity | null>(null);
  const [loading, setLoading] = useState(true);

  // --- HELPER 1: CHECK IF LINK IS REAL ---
  const isValidUrl = (string: string) => {
    if (!string) return false;
    // Check if it looks like a website
    return string.includes("http") || string.includes("www.") || string.includes(".co") || string.includes(".com");
  };

  // --- HELPER 2: GENERATE THE BUTTON LINK ---
  const getApplyLink = (opp: Opportunity) => {
    if (isValidUrl(opp.applicationLink)) {
      // If it's a real link, fix missing https if needed
      if (opp.applicationLink.startsWith("http")) return opp.applicationLink;
      return `https://${opp.applicationLink}`;
    }
    // FALLBACK: If link is bad/text, Google Search for it!
    return `https://www.google.com/search?q=${encodeURIComponent(opp.title + " application")}`;
  };

  useEffect(() => {
    const oppId = Array.isArray(params.id) ? params.id[0] : params.id;
    if (!oppId) return;

    const fetchOpportunity = async () => {
      try {
        const docRef = doc(db, "opportunities", oppId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setOpportunity({ id: docSnap.id, ...docSnap.data() } as Opportunity);
        } else {
          console.log("No such document!");
        }
      } catch (error) {
        console.error("Error fetching document:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunity();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white animate-pulse text-xl">Loading details...</div>
      </div>
    );
  }

  if (!opportunity) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white">
        <h2 className="text-2xl font-bold mb-4">Opportunity not found</h2>
        <button onClick={() => router.back()} className="text-blue-400 hover:underline">
          ← Go Back
        </button>
      </div>
    );
  }

  // --- LOGIC TO REMOVE REDUNDANCY ---
  // If we find a "Summary Requirement" (one with semicolons), we ONLY use that one.
  // Otherwise, we show the whole list.
  const summaryReq = opportunity.requirements.find(r => r.includes(';'));
  const cleanRequirements = summaryReq ? [summaryReq] : opportunity.requirements;
  
  const linkIsReal = isValidUrl(opportunity.applicationLink);

  return (
    <main className="min-h-screen bg-black text-white p-6 md:p-12 font-sans">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center text-slate-400 hover:text-white mb-8 transition-colors">
          ← Back to Opportunities
        </Link>

        {/* Header Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-6">
            <div>
              <span className="inline-block bg-blue-500/10 text-blue-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-3">
                {opportunity.type}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{opportunity.title}</h1>
              <p className="text-xl text-slate-300">{opportunity.company}</p>
            </div>
            
            <a 
              href={getApplyLink(opportunity)} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`${
                linkIsReal ? 'bg-blue-600 hover:bg-blue-700' : 'bg-slate-700 hover:bg-slate-600'
              } text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg whitespace-nowrap w-full md:w-auto text-center`}
            >
              {linkIsReal ? "Apply Now ↗" : "Search to Apply ↗"}
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-slate-800">
            <div>
              <p className="text-slate-500 text-sm mb-1">Location</p>
              <p className="font-medium">{opportunity.location}</p>
            </div>
            <div>
              <p className="text-slate-500 text-sm mb-1">Closing Date</p>
              <p className="font-medium text-orange-400">{opportunity.closingDate}</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* REQUIREMENTS SECTION */}
          <div className="md:col-span-2 space-y-8">
            <section>
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <span className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center mr-3 text-sm">1</span>
                Requirements
              </h3>
              
              <div className="space-y-4">
                {cleanRequirements.length > 0 ? (
                  cleanRequirements.map((req, index) => {
                    
                    // Display the "Summary" style (Blue Box)
                    if (req.includes(';')) {
                      return (
                        <div key={index} className="bg-slate-900 border border-slate-700 rounded-xl p-5">
                          <p className="text-blue-400 text-xs font-bold uppercase mb-3">Eligibility Details</p>
                          <ul className="space-y-2">
                            {req.split(';').map((subReq, i) => (
                              <li key={i} className="flex items-start text-slate-300 text-sm leading-relaxed">
                                <span className="mr-2 text-slate-500 mt-0.5">•</span>
                                {subReq.trim()}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )
                    }

                    // Display Normal Requirements (Simple Bullets)
                    return (
                      <div key={index} className="flex items-start bg-slate-900/50 p-4 rounded-lg border border-slate-800">
                        <span className="text-blue-500 mr-3 mt-0.5">•</span>
                        <span className="text-slate-300 leading-relaxed">{req}</span>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-slate-500 italic">No specific requirements listed.</p>
                )}
              </div>
            </section>
          </div>

          {/* FIELDS OF STUDY SECTION */}
          <div className="space-y-8">
            <section>
              <h3 className="text-xl font-bold mb-4">Fields of Study</h3>
              <div className="flex flex-wrap gap-2">
                {opportunity.fieldsOfStudy.length > 0 ? (
                  opportunity.fieldsOfStudy.map((field, index) => (
                    <span 
                      key={index} 
                      className="bg-slate-800 text-slate-300 text-sm px-3 py-1.5 rounded-md border border-slate-700"
                    >
                      {field}
                    </span>
                  ))
                ) : (
                  <p className="text-slate-500 italic text-sm">Open to all fields</p>
                )}
              </div>
            </section>
          </div>

        </div>
      </div>
    </main>
  );
}