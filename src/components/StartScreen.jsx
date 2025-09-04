import React from "react";
import { Play } from "lucide-react";

const StartScreen = ({
  onStart,
  questionsCount,
  difficulty,
  setDifficulty,
}) => (
  <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg w-full text-center">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-3 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Trivia Challenge
        </h1>
        <p className="text-gray-600 text-lg">
          Test your knowledge with {questionsCount} questions from Open Trivia DB
        </p>
      </div>

      <div className="mb-8">
        <div className="bg-gray-50 rounded-xl p-6 mb-6">
          <h3 className="font-bold text-gray-800 mb-4">Difficulty Level</h3>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {["easy", "medium", "hard"].map((level) => (
              <button
                key={level}
                onClick={() => setDifficulty(level)}
                className={`py-2 px-3 rounded-lg font-medium transition-all duration-300 transform ${
                  difficulty === level
                    ? "bg-indigo-600 text-white shadow-lg scale-105"
                    : "bg-white border-2 border-gray-200 text-gray-700 hover:border-indigo-300 hover:bg-gray-100 hover:scale-105"
                }`}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
          <div className="text-left space-y-2 text-sm text-gray-600">
            <h4 className="font-semibold text-gray-700">Game Rules:</h4>
            <ul className="space-y-1 ml-4">
              <li>• {questionsCount} multiple choice questions</li>
              <li>• 30 seconds per question</li>
              <li>• Choose your answer carefully</li>
              <li>• Review all answers at the end</li>
            </ul>
          </div>
        </div>
      </div>

      <button
        onClick={onStart}
        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center mx-auto shadow-lg"
      >
        <Play className="w-5 h-5 mr-2" />
        Start Quiz
      </button>
    </div>
  </div>
);

export default StartScreen;
