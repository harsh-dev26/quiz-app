import React from "react";

const AnswerReview = ({ question, selectedAnswer, correctAnswer }) => {
  const isCorrect = selectedAnswer === correctAnswer;

  return (
    <div
      className={`rounded-xl p-6 mb-4 border-2 ${
        isCorrect ? "border-green-400 bg-green-50" : "border-red-400 bg-red-50"
      }`}
    >
      <h3
        className="text-lg font-bold text-gray-800 mb-3"
        dangerouslySetInnerHTML={{ __html: question }}
      />

      <div className="space-y-2">
        <p
          className={`${
            isCorrect ? "text-green-700" : "text-red-700"
          } font-medium`}
        >
          Your answer:{" "}
          <span
            dangerouslySetInnerHTML={{ __html: selectedAnswer || "No answer" }}
          />
        </p>

        {!isCorrect && (
          <p className="text-green-700 font-medium">
            Correct answer:{" "}
            <span dangerouslySetInnerHTML={{ __html: correctAnswer }} />
          </p>
        )}
      </div>
    </div>
  );
};

export default AnswerReview;
