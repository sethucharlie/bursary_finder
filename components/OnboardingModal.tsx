"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

interface OnboardingModalProps {
  onClose: () => void;
  onSave: (preferences: UserProfile) => void;
}

export interface UserProfile {
  name: string;
  email: string;
  level: string; // e.g., "Grade 12"
  field: string; // e.g., "IT"
}

export function OnboardingModal({ onClose, onSave }: OnboardingModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1); // Step 1: Info, Step 2: Success
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState<UserProfile>({
    name: "",
    email: "",
    level: "Undergraduate",
    field: "Information Technology",
  });

  // Check if user has already visited
  useEffect(() => {
    const hasProfile = localStorage.getItem("bursary_user_profile");
    const hasSkipped = sessionStorage.getItem("bursary_skip_onboarding");
    
    // Only show if no profile AND they haven't skipped this session
    if (!hasProfile && !hasSkipped) {
      // Small delay for smooth entrance
      setTimeout(() => setIsOpen(true), 1000);
    }
  }, []);

  const handleSkip = () => {
    setIsOpen(false);
    sessionStorage.setItem("bursary_skip_onboarding", "true"); // Remember they skipped for this session
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Save to Firebase (Your "Email List" + Data)
      await addDoc(collection(db, "users"), {
        ...formData,
        createdAt: new Date(),
      });

      // 2. Save to Local Storage (To remember them)
      localStorage.setItem("bursary_user_profile", JSON.stringify(formData));

      // 3. Trigger the "Personalize" action
      onSave(formData);
      setStep(2); // Show success message
      
      // Close after 2 seconds
      setTimeout(() => {
        setIsOpen(false);
        onClose();
      }, 2000);

    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={handleSkip} />

      {/* Modal Content */}
      <div className="relative bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl p-6 shadow-2xl shadow-blue-900/20">
        
        {step === 1 ? (
          <>
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-4">
                👋
              </div>
              <h2 className="text-2xl font-bold text-white">Let's find your match</h2>
              <p className="text-slate-400 text-sm mt-2">
                Create a profile to see bursaries that match your studies. We'll also email you when new ones drop.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="e.g. Thabo"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email</label>
                <input 
                  required
                  type="email" 
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Level</label>
                    <select 
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
                        value={formData.level}
                        onChange={(e) => setFormData({...formData, level: e.target.value})}
                    >
                        <option>Grade 12</option>
                        <option>Undergraduate</option>
                        <option>Postgraduate</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Field</label>
                    <select 
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
                        value={formData.field}
                        onChange={(e) => setFormData({...formData, field: e.target.value})}
                    >
                        <option>IT / Computer Science</option>
                        <option>Engineering</option>
                        <option>Accounting / Finance</option>
                        <option>Health Science</option>
                        <option>Law</option>
                        <option>Arts / Humanities</option>
                        <option>Other</option>
                    </select>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-all mt-4 flex justify-center items-center"
              >
                {loading ? "Saving..." : "Create Profile & Personalize"}
              </button>
            </form>

            <button 
              onClick={handleSkip} 
              className="w-full text-slate-500 text-sm mt-4 hover:text-white transition-colors"
            >
              Continue without profile
            </button>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 border border-green-500/50">
              ✓
            </div>
            <h3 className="text-xl font-bold text-white">Profile Created!</h3>
            <p className="text-slate-400 mt-2">Sorting opportunities for you...</p>
          </div>
        )}
      </div>
    </div>
  );
}