"use client";

import { useState, useEffect } from "react";
import { BookOpen, ChevronRight, Eye, ChevronLeft } from "lucide-react";

// --- 1. SHUFFLE UTILITY ---
const shuffleArray = (array) => {
  let shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function GKZone() {
  
  // --- 2. CATEGORIES ---
  const categories = [
    "MP GK", "Computer GK", "Hindi Grammar GK", "History GK", "Science GK", 
    "Reasoning questions", "SSC GK", "Rail GK", "India GK", "World GK",
    "Indian Political GK", "Geography GK", "Sports GK", "UP GK", "Bihar GK",
    "Rajasthan GK", "General Knowledge", "Physics GK", "Chemistry GK", "Biology GK"
  ];

  // --- 3. DUMMY DATA (Maine data badha diya hai taki Pagination dikhe) ---
  // Note: Real app mein ye database se aayega. Abhi testing ke liye copy-paste kiya hai.
  const rawQuestions = [
    // MP GK Questions (Page 1 content)
    { id: 1, category: "MP GK", question: "मध्य प्रदेश का स्थापना दिवस कब मनाया जाता है?", options: ["1 नवंबर", "1 दिसंबर", "15 अगस्त", "26 जनवरी"], correct: "1 नवंबर" },
    { id: 2, category: "MP GK", question: "MP की जीवन रेखा किस नदी को कहा जाता है?", options: ["नर्मदा", "चंबल", "ताप्ती", "बेतवा"], correct: "नर्मदा" },
    { id: 3, category: "MP GK", question: "सांची का स्तूप किस जिले में है?", options: ["रायसेन", "भोपाल", "विदिशा", "सागर"], correct: "रायसेन" },
    { id: 4, category: "MP GK", question: "कान्हा किसली राष्ट्रीय उद्यान कहाँ है?", options: ["मंडला", "बालाघाट", "छिंदवाड़ा", "जबलपुर"], correct: "मंडला" },
    { id: 5, category: "MP GK", question: "MP का उच्च न्यायालय (High Court) कहाँ स्थित है?", options: ["जबलपुर", "इंदौर", "ग्वालियर", "भोपाल"], correct: "जबलपुर" },
    { id: 6, category: "MP GK", question: "भोपाल गैस त्रासदी किस वर्ष हुई थी?", options: ["1984", "1980", "1992", "1986"], correct: "1984" },
    { id: 7, category: "MP GK", question: "खजुराहो के मंदिर किस जिले में हैं?", options: ["छतरपुर", "टीकमगढ़", "पन्ना", "सतना"], correct: "छतरपुर" },
    { id: 8, category: "MP GK", question: "MP में कुम्भ का मेला कहाँ लगता है?", options: ["उज्जैन", "महेश्वर", "ओंकारेश्वर", "अमरकंटक"], correct: "उज्जैन" },
    { id: 9, category: "MP GK", question: "धुआंधार जलप्रपात किस नदी पर है?", options: ["नर्मदा", "ताप्ती", "सोन", "चंबल"], correct: "नर्मदा" },
    { id: 10, category: "MP GK", question: "MP का राजकीय पशु कौन सा है?", options: ["बारहसिंगा", "बाघ", "शेर", "हाथी"], correct: "बारहसिंगा" },
    
    // MP GK Questions (Page 2 content - Testing ke liye extra data)
    { id: 11, category: "MP GK", question: "इंदौर किस नदी के किनारे बसा है?", options: ["खान नदी", "क्षिप्रा", "नर्मदा", "बेतवा"], correct: "खान नदी" },
    { id: 12, category: "MP GK", question: "रानी लक्ष्मीबाई की समाधि कहाँ है?", options: ["ग्वालियर", "झाँसी", "शिवपुरी", "दतिया"], correct: "ग्वालियर" },
    { id: 13, category: "MP GK", question: "MP का सबसे छोटा राष्ट्रीय उद्यान कौन सा है?", options: ["फासिल", "वन विहार", "पेंच", "माधव"], correct: "फासिल" },
    { id: 14, category: "MP GK", question: "हीरा उत्पादन में MP का कौन सा जिला प्रथम है?", options: ["पन्ना", "सतना", "रीवा", "कटनी"], correct: "पन्ना" },
    { id: 15, category: "MP GK", question: "MP की ऊर्जा राजधानी किसे कहते हैं?", options: ["सिंगरौली", "शहडोल", "अनूपपुर", "उमरिया"], correct: "सिंगरौली" },

    // Computer GK (Sample)
    { id: 20, category: "Computer GK", question: "CPU का फुल फॉर्म क्या है?", options: ["Central Processing Unit", "Central Program Unit", "Control Processing Unit", "None"], correct: "Central Processing Unit" },
    { id: 21, category: "Computer GK", question: "1 KB में कितने Bytes होते हैं?", options: ["1024", "1000", "512", "1048"], correct: "1024" },
  ];

  // --- 4. STATE MANAGEMENT ---
  const [activeCategory, setActiveCategory] = useState("MP GK");
  const [displayQuestions, setDisplayQuestions] = useState([]); 
  const [revealedAnswers, setRevealedAnswers] = useState({});
  
  // -- PAGINATION STATES --
  const [currentPage, setCurrentPage] = useState(1);
  const questionsPerPage = 10; // 1 Page par sirf 10 questions

  // Shuffle & Filter Logic
  useEffect(() => {
    const filtered = rawQuestions.filter((q) => q.category === activeCategory);
    const shuffled = filtered.map((q) => ({
      ...q,
      options: shuffleArray(q.options),
    }));
    setDisplayQuestions(shuffleArray(shuffled));
    setRevealedAnswers({});
    setCurrentPage(1); // Jab topic badle to page 1 par wapas aajao
  }, [activeCategory]);

  const toggleAnswer = (questionId) => {
    setRevealedAnswers((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  // --- 5. PAGINATION LOGIC ---
  const indexOfLastQ = currentPage * questionsPerPage;
  const indexOfFirstQ = indexOfLastQ - questionsPerPage;
  const currentQuestions = displayQuestions.slice(indexOfFirstQ, indexOfLastQ);
  const totalPages = Math.ceil(displayQuestions.length / questionsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Page change hone par upar scroll karo (Smoothly)
    document.getElementById("gk-quiz")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleNext = () => {
    if (currentPage < totalPages) paginate(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) paginate(currentPage - 1);
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800">
          📚 <span className="text-blue-600">GK Quiz Zone</span> (प्रैक्टिस सेट)
        </h2>
        <p className="text-gray-600 mt-2">अपनी पसंद का विषय चुनें और तैयारी शुरू करें</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        
        {/* --- LEFT SIDEBAR --- */}
        <div className="w-full md:w-1/4 bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200 flex flex-col h-[500px]">
          <div className="bg-slate-800 text-white p-4 font-bold text-lg flex items-center gap-2 flex-shrink-0">
            <BookOpen size={20} /> Topics List
          </div>
          <div className="overflow-y-auto flex-grow scrollbar-thin scrollbar-thumb-gray-300">
            <div className="divide-y divide-gray-100">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left p-3.5 font-medium flex justify-between items-center transition-colors text-sm hover:pl-5 duration-200 ${
                    activeCategory === cat
                      ? "bg-blue-50 text-blue-700 border-l-4 border-blue-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {cat}
                  {activeCategory === cat && <ChevronRight size={16} />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* --- RIGHT SIDE (Questions) --- */}
        <div className="w-full md:w-3/4">
           <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                 <span className="bg-blue-600 text-white px-3 py-1 rounded text-sm font-bold shadow-sm">Topic</span>
                 <h3 className="text-xl font-bold text-gray-800 border-b-2 border-yellow-400 pb-1">{activeCategory}</h3>
              </div>
              <div className="text-sm text-gray-500 font-medium">
                Page {currentPage} of {totalPages === 0 ? 1 : totalPages}
              </div>
           </div>

           <div className="space-y-6">
             {currentQuestions.length > 0 ? (
               currentQuestions.map((q, index) => {
                 // Sahi question number dikhane ke liye calculation
                 const globalIndex = indexOfFirstQ + index + 1;
                 
                 return (
                   <div key={q.id} className="bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition">
                     
                     <h4 className="text-lg font-bold text-gray-800 mb-4 flex gap-2">
                       <span className="text-blue-600">Q{globalIndex}.</span> {q.question}
                     </h4>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                       {q.options.map((opt, i) => {
                         const isCorrect = opt === q.correct;
                         const showColor = revealedAnswers[q.id]; 

                         return (
                           <div 
                             key={i} 
                             className={`p-3 rounded-lg border font-medium text-sm md:text-base transition-colors
                               ${showColor && isCorrect ? "bg-green-100 border-green-500 text-green-900" : "bg-gray-50 border-gray-200 text-gray-700"}
                             `}
                           >
                             <span className="mr-2 font-bold text-gray-400">{String.fromCharCode(65 + i)}.</span> 
                             {opt}
                           </div>
                         );
                       })}
                     </div>

                     <div className="flex justify-between items-center border-t pt-4">
                        <button 
                          onClick={() => toggleAnswer(q.id)}
                          className={`flex items-center gap-2 font-bold px-5 py-2 rounded-full transition shadow-sm ${
                            revealedAnswers[q.id] 
                            ? "bg-gray-200 text-gray-700 hover:bg-gray-300" 
                            : "bg-blue-600 text-white hover:bg-blue-700"
                          }`}
                        >
                          <Eye size={18} /> {revealedAnswers[q.id] ? "Hide Answer" : "Show Answer"}
                        </button>

                        {revealedAnswers[q.id] && (
                          <span className="text-green-700 font-bold text-sm bg-green-50 px-3 py-1 rounded border border-green-200 animate-in fade-in">
                            ✅ Correct: {q.correct}
                          </span>
                        )}
                     </div>
                   </div>
                 );
               })
             ) : (
               <div className="p-12 text-center bg-white rounded-xl border border-dashed border-gray-300">
                 <p className="text-gray-500 text-lg">अभी इस टॉपिक के प्रश्न अपलोड किए जा रहे हैं।</p>
                 <p className="text-sm text-gray-400 mt-2">कृपया "MP GK" चेक करें (वहाँ डेमो डाटा है)।</p>
               </div>
             )}
           </div>

           {/* --- PAGINATION CONTROLS (Bottom 1 2 3 Next) --- */}
           {totalPages > 1 && (
             <div className="mt-8 flex justify-center items-center gap-2">
               
               {/* Previous Button */}
               <button 
                 onClick={handlePrev}
                 disabled={currentPage === 1}
                 className={`p-2 rounded-lg border ${currentPage === 1 ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-white text-blue-600 hover:bg-blue-50 border-blue-200"}`}
               >
                 <ChevronLeft size={20} />
               </button>

               {/* Page Numbers */}
               {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                 <button
                   key={number}
                   onClick={() => paginate(number)}
                   className={`w-10 h-10 rounded-lg font-bold border transition ${
                     currentPage === number
                       ? "bg-blue-600 text-white border-blue-600 shadow-md transform scale-105"
                       : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:border-blue-300"
                   }`}
                 >
                   {number}
                 </button>
               ))}

               {/* Next Button */}
               <button 
                 onClick={handleNext}
                 disabled={currentPage === totalPages}
                 className={`flex items-center gap-1 px-4 py-2 rounded-lg border font-bold ${currentPage === totalPages ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-blue-600 text-white border-blue-600 hover:bg-blue-700"}`}
               >
                 Next <ChevronRight size={18} />
               </button>

             </div>
           )}

        </div>

      </div>
    </div>
  );
}