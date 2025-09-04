import React from "react";

const ResultsSummary = ({ score, total }) => (
  <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl p-6 text-center mb-8">
    <h2 className="text-2xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>
    <p className="text-xl text-gray-700">
      You scored <span className="font-bold text-green-600">{score}</span> out of {total}
    </p>
    <p className="text-gray-500 mt-2">
      {(score / total * 100).toFixed(1)}% correct answers
    </p>
  </div>
);

export default ResultsSummary;
