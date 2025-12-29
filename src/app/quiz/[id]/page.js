"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle, XCircle, RefreshCcw } from "lucide-react";

export default function QuizPage({ params }) {
  const questions = [
    {
      id: 1,
      question: "मध्य प्रदेश की राजधानी क्या है? (Capital of MP)",
      options: ["Indore", "Bhopal", "Gwalior", "Jabalpur"],
      correct: 1,
      explanation: "भोपाल को झीलों की नगरी भी कहा जाता है और यह MP की राजधानी है।",
    },
    {
      id: 2,
      question: "MP का सबसे बड़ा राष्ट्रीय उद्यान (National Park) कौन सा है?",
      options: ["Kanha Kisli", "Bandhavgarh", "Pench", "Satpura"],
      correct: 0,
      explanation: "कान्हा किसली MP का सबसे बड़ा और पहला टाइगर रिज़र्व है।",
    }
  ];

  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleOptionClick = (index) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === questions[currentQ].correct) setScore(score + 1);
  };

  const handleNext = () => {
    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
          <h2 className="text-3xl font-bold mb-4 text-blue-900">Quiz Completed! 🏆</h2>
          <div className="text-6xl font-bold text-blue-600 mb-4">{score} / {questions.length}</div>
          <Link href="/" className="bg-gray-800 text-white px-6 py-3 rounded-lg font-bold hover:bg-black transition flex items-center justify-center gap-2">
            <RefreshCcw size={20} /> Home Page
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 md:p-10">
          <h2 className="text-gray-500 font-bold text-sm uppercase mb-2">Question {currentQ + 1} of {questions.length}</h2>
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">{questions[currentQ].question}</h3>
          <div className="space-y-3">
            {questions[currentQ].options.map((option, index) => {
              let btnColor = "bg-gray-100 hover:bg-gray-200 text-gray-800";
              if (isAnswered) {
                if (index === questions[currentQ].correct) btnColor = "bg-green-100 border-green-500 text-green-800";
                else if (index === selectedOption) btnColor = "bg-red-100 border-red-500 text-red-800";
                else btnColor = "opacity-50";
              }
              return (
                <button key={index} onClick={() => handleOptionClick(index)} className={`w-full text-left p-4 rounded-lg font-medium border-2 border-transparent transition-all ${btnColor}`}>
                  {option}
                </button>
              );
            })}
          </div>
          {isAnswered && (
            <div className="mt-8 text-right">
              <button onClick={handleNext} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700">
                {currentQ + 1 === questions.length ? "Finish" : "Next 👉"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}