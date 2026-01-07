import Link from "next/link";

interface OpportunityProps {
  data: {
    id: string;
    title: string;
    company: string;
    type: string;
    location: string;
    closingDate: string;
    applicationLink?: string;
    requirements?: string[];
    fieldsOfStudy?: string[];
  };
}

export function OpportunityCard({ data }: OpportunityProps) {
  // 1. Safe Deadline Logic
  const hasDeadline = data.closingDate && data.closingDate !== "Open";
  
  // 2. SMART LIST BUILDER (Your logic, kept intact)
  const getSmartRequirements = () => {
    let list: string[] = [];
    if (data.fieldsOfStudy && data.fieldsOfStudy.length > 0) {
      list.push(`🎓 ${data.fieldsOfStudy.slice(0, 2).join(", ")}`); 
    }
    if (data.requirements) {
      const rawString = data.requirements.join(";");
      const parts = rawString.split(';');
      const cleanParts = parts.filter(part => {
        const p = part.trim();
        return (
          p.length > 3 &&            
          p.length < 60 &&           
          !p.includes("Field:") &&   
          !p.includes("Extra Requirements: none") &&
          p.toLowerCase() !== "none"
        );
      });
      cleanParts.forEach(p => list.push(p.trim()));
    }
    list = [...new Set(list)];
    return list.slice(0, 3);
  };

  const smartList = getSmartRequirements();

  // Helper for gradient based on type (Optional visual flair)
  const getGradient = () => {
    if (data.type === "Bursary") return "from-blue-600 to-indigo-700";
    if (data.type === "Internship") return "from-purple-600 to-violet-700";
    return "from-slate-700 to-slate-800"; // Default
  };

  return (
    <div className="group relative bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col h-full">
      
      {/* --- HEADER: Gradient & Glass --- */}
      {/* We use a gradient background to give it depth */}
      <div className={`h-32 p-6 flex flex-col justify-center items-center text-center relative bg-gradient-to-br ${getGradient()}`}>
        
        {/* Decorative background glow */}
        <div className="absolute top-0 left-0 w-full h-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Type Tag (Glassmorphism style) */}
        <span className="absolute top-4 left-4 bg-black/20 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
          {data.type}
        </span>
        
        {/* Company Name - Typography focus */}
        <h2 className="text-2xl font-black text-white leading-tight drop-shadow-md tracking-tight">
          {data.company}
        </h2>
      </div>

      {/* --- BODY: Clean & Airy --- */}
      <div className="p-6 flex flex-col flex-grow bg-slate-900">
        
        {/* Title */}
        <h3 className="text-lg font-bold text-slate-100 mb-4 leading-snug line-clamp-2 group-hover:text-blue-400 transition-colors">
          {data.title}
        </h3>

        {/* Location Tag */}
        <div className="flex items-center mb-5">
           <div className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 mr-2 border border-slate-700">
             <svg className="w-3 h-3 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
           </div>
           <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">
             {data.location || "SA, National"}
           </span>
        </div>

        {/* The Smart List (Styled as Cards) */}
        <div className="space-y-2 mb-6">
          {smartList.length > 0 ? (
            smartList.map((item, index) => (
              <div key={index} className="flex items-start">
                {/* Custom checkmark bullet */}
                <svg className="w-4 h-4 mr-2.5 text-emerald-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                <span className="text-sm text-slate-300 leading-snug">{item}</span>
              </div>
            ))
          ) : (
             <p className="text-slate-500 text-sm italic pl-1">Tap to view full eligibility details.</p>
          )}
        </div>

        {/* Divider */}
        <div className="mt-auto border-t border-slate-800/50 pt-4 flex items-center justify-between">
            
            {/* Deadline Badge */}
            <div className={`flex items-center px-2.5 py-1 rounded-md border ${hasDeadline ? "bg-orange-500/10 border-orange-500/20 text-orange-400" : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"}`}>
               <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
               <span className="text-xs font-bold">
                 {hasDeadline ? data.closingDate : "Open / No Deadline"}
               </span>
            </div>

            {/* Action Arrow */}
            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
               <svg className="w-4 h-4 text-slate-400 group-hover:text-white transform group-hover:translate-x-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </div>
        </div>

      </div>

      {/* Invisible Link Overlay */}
      <Link href={`/opportunity/${data.id}`} className="absolute inset-0 z-10" aria-label={`View details for ${data.title}`} />
    </div>
  );
}