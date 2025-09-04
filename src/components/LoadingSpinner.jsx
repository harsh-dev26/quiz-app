import React from "react";

const LoadingSpinner = ({ message = "Loading..." }) => (
  <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl shadow-2xl p-8 text-center max-w-md w-full">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-200 border-t-indigo-600 mx-auto mb-6"></div>
      <p className="text-gray-700 text-lg font-medium">{message}</p>
    </div>
  </div>
);

export default LoadingSpinner;
