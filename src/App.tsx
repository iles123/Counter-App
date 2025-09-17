import { useState } from "react";


const App = () => {
  const [counter, setCounter] = useState(0);

  const handleIncrement = () => {
    setCounter(counter + 1);
  };

  const handleDecrement = () => {
    setCounter(counter - 1);
  };

  const handleReset = () => {
    setCounter(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Counter App</h1>
          <p className="text-gray-600">Simple and elegant counter</p>
        </div>

        {/* Counter Display */}
        <div className="mb-8">
          <div className="bg-gray-50 rounded-xl p-6 mb-4">
            <span className="text-6xl font-bold text-indigo-600">{counter}</span>
          </div>
          <p className="text-sm text-gray-500">Current count</p>
        </div>

        {/* Buttons */}
        <div className="space-y-4">
          <div className="flex gap-3">
            <button
              onClick={handleDecrement}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              - Decrement
            </button>
            <button
              onClick={handleIncrement}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              + Increment
            </button>
          </div>
          
          <button
            onClick={handleReset}
            className="w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            Reset
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-400">Built with React & Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
};

export default App;