import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react"; 
import GKZone from "@/components/GKZone"; // 1. Yahan humne GKZone import kiya

export default function Home() {
  // Dummy Data 
  const results = [
    "MP Police Constable Final Result 2025",
    "SSC GD Constable Answer Key 2025",
    "UPSC Civil Services Prelims Result",
    "Railway Group D Cutoff Marks",
  ];

  const admitCards = [
    "MP Patwari Admit Card 2025",
    "CTET July 2025 Hall Ticket",
    "IBPS PO Mains Call Letter",
    "CRPF Head Constable Admit Card",
  ];

  const latestJobs = [
    "MP Sub Inspector (SI) Online Form 2025",
    "India Post GDS 30,000 Post Online Form",
    "SBI Clerk Recruitment 2025 Apply Now",
    "RRC Railway Apprentice Online Form",
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Hero Section */}
      <div className="bg-white shadow-sm py-12 text-center border-b">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800">
          Welcome to Sarkari<span className="text-blue-600">Raftaar</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600 font-medium">
          India & MP's Fastest Job Update & Quiz Portal
        </p>

        {/* Search Bar */}
        <div className="mt-8 flex justify-center px-4">
          <div className="flex w-full max-w-lg shadow-lg rounded-lg overflow-hidden border border-gray-200">
            <input
              type="text"
              placeholder="Search for Jobs (e.g. MP Police, SSC)..."
              className="w-full p-4 outline-none text-gray-700"
            />
            <button className="bg-blue-600 text-white px-8 font-bold hover:bg-blue-700 transition duration-300">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Main 3 Columns Section */}
      <div className="container mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Box 1: Results (Red Theme) */}
          <div className="bg-white rounded-xl shadow-lg border-t-4 border-pink-600 overflow-hidden hover:shadow-2xl transition duration-300">
            <div className="bg-pink-50 p-4 border-b border-pink-100 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-pink-700">♦ Results</h2>
              <ArrowRight className="text-pink-600 w-5 h-5" />
            </div>
            <ul className="divide-y divide-gray-100">
              {results.map((item, index) => (
                <li key={index} className="p-4 hover:bg-pink-50 transition cursor-pointer flex items-start gap-2">
                  <span className="text-pink-600 mt-1">➤</span>
                  <Link href="#" className="text-gray-700 font-medium hover:text-pink-700 hover:underline">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="p-3 text-center bg-gray-50">
              <button className="text-pink-600 font-bold text-sm hover:underline">View More Results...</button>
            </div>
          </div>

          {/* Box 2: Admit Cards (Blue Theme) */}
          <div className="bg-white rounded-xl shadow-lg border-t-4 border-blue-600 overflow-hidden hover:shadow-2xl transition duration-300">
            <div className="bg-blue-50 p-4 border-b border-blue-100 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-blue-700">♦ Admit Card</h2>
              <ArrowRight className="text-blue-600 w-5 h-5" />
            </div>
            <ul className="divide-y divide-gray-100">
              {admitCards.map((item, index) => (
                <li key={index} className="p-4 hover:bg-blue-50 transition cursor-pointer flex items-start gap-2">
                  <span className="text-blue-600 mt-1">➤</span>
                  <Link href="#" className="text-gray-700 font-medium hover:text-blue-700 hover:underline">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="p-3 text-center bg-gray-50">
              <button className="text-blue-600 font-bold text-sm hover:underline">View More Admit Cards...</button>
            </div>
          </div>

          {/* Box 3: Latest Jobs (Green/Black Theme - Most Important) */}
          <div className="bg-white rounded-xl shadow-lg border-t-4 border-black overflow-hidden hover:shadow-2xl transition duration-300">
            <div className="bg-gray-100 p-4 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">♦ Latest Jobs</h2>
              <Sparkles className="text-yellow-500 w-6 h-6 animate-pulse" />
            </div>
            <ul className="divide-y divide-gray-100">
              {latestJobs.map((item, index) => (
                <li key={index} className="p-4 hover:bg-gray-50 transition cursor-pointer flex items-start gap-2">
                   {/* Blinking New Tag */}
                  {index === 0 && (
                    <span className="bg-red-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold animate-pulse">
                      NEW
                    </span>
                  )}
                  {/* 2. Yahan maine Link ko sahi Job Page par bheja hai */}
                  <Link href="/job/mp-police-constable" className="text-gray-700 font-medium hover:text-blue-700 hover:underline">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="p-3 text-center bg-gray-50">
              <button className="text-black font-bold text-sm hover:underline">View More Jobs...</button>
            </div>
          </div>

        </div>
      </div>

      {/* --- 3. GK QUIZ SECTION ADDED HERE --- */}
      <div id="gk-quiz" className="bg-white border-t mt-16 py-10 shadow-inner">
        <GKZone />
      </div>

    </div>
  );
}