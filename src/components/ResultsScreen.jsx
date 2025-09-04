import React from "react";
import { RefreshCw } from "lucide-react";
import ResultsSummary from "./ResultsSummary";
import AnswerReview from "./AnswerReview";

const ResultsScreen = ({ questions, answers, onRestart }) => {
  const score = questions.reduce(
    (acc, q, i) => acc + (answers[i] === q.correct_answer ? 1 : 0),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 p-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <ResultsSummary score={score} total={questions.length} />

        <div className="max-h-[60vh] overflow-y-auto pr-2 mb-6">
          {questions.map((q, i) => (
            <AnswerReview
              key={i}
              question={q.question}
              selectedAnswer={answers[i]}
              correctAnswer={q.correct_answer}
            />
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={onRestart}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center mx-auto shadow-lg"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultsScreen;
