import React, { useState, useEffect } from "react";
import Timer from "./Timer";

const QuestionCard = ({
  question,
  currentIndex,
  totalQuestions,
  timeLeft,
  selectedAnswer,
  onAnswerSelect,
  onNext,
}) => {
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    // Reset feedback when question changes
    setShowAnswer(false);
  }, [question]);

  const handleSelect = (index) => {
    onAnswerSelect(index);
    setShowAnswer(true); // Show correct/wrong feedback
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-xl mx-auto">
      {/* Timer */}
      <Timer timeLeft={timeLeft} maxTime={30} />

      {/* Question number */}
      <p className="text-gray-600 mb-2">
        Question {currentIndex + 1} of {totalQuestions}
      </p>

      {/* Question text */}
      <h2
        className="text-xl font-semibold mb-4"
        dangerouslySetInnerHTML={{ __html: question.question }}
      />

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isCorrect = option === question.correct_answer;
          const isSelected = selectedAnswer === index;

          let bgClass = "bg-gray-50 hover:bg-gray-100 border-gray-300";

          if (showAnswer) {
            if (isCorrect) bgClass = "bg-green-500 text-white border-green-500";
            else if (isSelected) bgClass = "bg-red-500 text-white border-red-500";
          } else if (isSelected) {
            bgClass = "bg-indigo-500 text-white border-indigo-500";
          }

          return (
            <button
              key={index}
              onClick={() => !showAnswer && handleSelect(index)}
              className={`w-full text-left px-4 py-2 rounded-lg border transition ${bgClass}`}
              dangerouslySetInnerHTML={{ __html: option }}
            />
          );
        })}
      </div>

      {/* Next button */}
      <button
        onClick={onNext}
        className="mt-6 w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 px-4 rounded-lg font-semibold hover:opacity-90 transition"
      >
        {currentIndex + 1 < totalQuestions ? "Next" : "Finish"}
      </button>
    </div>
  );
};

export default QuestionCard;
