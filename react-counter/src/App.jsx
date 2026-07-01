import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 flex justify-center items-center">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-96 text-center">

        <h1 className="text-4xl font-bold mb-6 text-gray-700">
          React Counter
        </h1>

        <div className="text-7xl font-bold text-blue-600 mb-8">
          {count}
        </div>

        <div className="flex justify-center gap-4">

          <button
            onClick={decrease}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl text-2xl transition"
          >
            -
          </button>

          <button
            onClick={reset}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-xl transition"
          >
            Reset
          </button>

          <button
            onClick={increase}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl text-2xl transition"
          >
            +
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;