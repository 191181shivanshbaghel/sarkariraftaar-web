import Link from "next/link";

export default function JobDetails({ params }) {
  // Abhi ke liye hum nakli data (Dummy Data) use kar rahe hain
  const jobData = {
    title: "MP Police Constable Recruitment 2025",
    postDate: "30 Dec 2025",
    shortInfo: "Madhya Pradesh Professional Examination Board (MPPEB) has released the notification for Constable GD & Radio vacancy. Candidates who are interested can apply online.",
    importantDates: [
      { label: "Application Begin", value: "15/01/2025" },
      { label: "Last Date to Apply", value: "15/02/2025" },
      { label: "Exam Date", value: "March 2025" },
    ],
    fees: [
      { label: "General / Other State", value: "₹560/-" },
      { label: "SC / ST / OBC", value: "₹310/-" },
      { label: "Payment Mode", value: "Online Only" },
    ],
    vacancyDetails: [
      { post: "Constable GD", total: "7090", eligibility: "Class 10th / 12th Pass" },
      { post: "Constable Radio", total: "321", eligibility: "ITI / Diploma in Electronics" },
    ],
    links: [
      { label: "Apply Online", url: "#", active: true },
      { label: "Download Notification", url: "#", active: true },
      { label: "Official Website", url: "#", active: true },
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden border border-gray-200">
        
        {/* Header Section */}
        <div className="bg-blue-600 p-6 text-white text-center">
          <h1 className="text-2xl md:text-3xl font-bold">{jobData.title}</h1>
          <p className="mt-2 text-blue-100">Post Date: {jobData.postDate} | Update: SarkariRaftaar</p>
        </div>

        {/* Short Info */}
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Short Information</h2>
          <p className="text-gray-600 leading-relaxed">{jobData.shortInfo}</p>
        </div>

        {/* Tables Section */}
        <div className="grid md:grid-cols-2 gap-6 p-6">
          <div>
            <h3 className="text-lg font-bold text-green-700 mb-3 border-b-2 border-green-500 inline-block">Important Dates</h3>
            <ul className="space-y-2">
              {jobData.importantDates.map((item, index) => (
                <li key={index} className="flex justify-between text-sm md:text-base border-b border-gray-100 pb-1">
                  <span className="font-semibold text-gray-700">{item.label}</span>
                  <span className="text-gray-900">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-green-700 mb-3 border-b-2 border-green-500 inline-block">Application Fee</h3>
            <ul className="space-y-2">
              {jobData.fees.map((item, index) => (
                <li key={index} className="flex justify-between text-sm md:text-base border-b border-gray-100 pb-1">
                  <span className="font-semibold text-gray-700">{item.label}</span>
                  <span className="text-gray-900">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Vacancy Details */}
        <div className="p-6 bg-gray-50">
           <h3 className="text-xl font-bold text-center text-gray-800 mb-4">Vacancy Details</h3>
           <div className="overflow-x-auto">
             <table className="w-full border-collapse border border-gray-300 bg-white text-sm md:text-base">
               <thead>
                 <tr className="bg-gray-200 text-left">
                   <th className="border p-2">Post Name</th>
                   <th className="border p-2">Total Post</th>
                   <th className="border p-2">Eligibility</th>
                 </tr>
               </thead>
               <tbody>
                 {jobData.vacancyDetails.map((row, index) => (
                   <tr key={index} className="text-gray-700">
                     <td className="border p-2 font-medium">{row.post}</td>
                     <td className="border p-2">{row.total}</td>
                     <td className="border p-2">{row.eligibility}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>

        {/* --- QUIZ SECTION --- */}
        <div className="p-6 bg-blue-50 border-t border-b border-blue-100 text-center">
          <h3 className="text-xl font-bold text-blue-900 mb-2">
            🎯 तैय्यारी शुरू करें (Free Resources)
          </h3>
          <p className="text-gray-600 mb-4 text-sm">
            इस जॉब के लिए पिछले साल के पेपर और मॉक टेस्ट फ्री में लगाएं।
          </p>
          <Link href="/quiz/mp-police-test">
            <button className="bg-orange-600 text-white text-lg px-8 py-3 rounded-full font-bold shadow-lg hover:bg-orange-700 hover:scale-105 transition transform animate-bounce">
                👉 Start Free Mock Test
            </button>
          </Link>
        </div>

        {/* Important Links */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-center text-gray-800 mb-6">Important Links</h3>
          <div className="space-y-3">
            {jobData.links.map((link, index) => (
              <div key={index} className="flex flex-col md:flex-row justify-between items-center bg-gray-100 p-3 rounded border hover:bg-gray-200 transition">
                <span className="font-bold text-gray-700 mb-2 md:mb-0">{link.label}</span>
                <Link href={link.url} className="bg-blue-600 text-white px-6 py-2 rounded font-bold hover:bg-blue-700 w-full md:w-auto text-center">
                  Click Here
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}