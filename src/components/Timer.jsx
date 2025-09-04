import React from "react";

const Timer = ({ timeLeft, maxTime=30 }) => {
  const progress = Math.max((timeLeft / maxTime) * 100, 0);

  return (
    <div className="mb-4">
      {/* Countdown text */}
      <p className="text-center font-semibold mb-2">Time left: {timeLeft}s</p>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className={`h-2 rounded-full transition-all duration-1000 ease-linear ${
            progress <= 30 ? "bg-red-500" : "bg-indigo-500"
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default Timer;

