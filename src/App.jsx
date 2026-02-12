import { useState } from "react";
import { evaluate } from "mathjs";

export default function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    setExpression((prev) => prev + value);
  };

  const clear = () => {
    setExpression("");
    setResult("");
  };

  const calculate = () => {
    try {
      const evalResult = evaluate(expression);
      setResult(evalResult.toString());
    } catch {
      setResult("Error");
    }
  };

  const buttons = [
    "sin(", "cos(", "tan(", "log(", "ln(",
    "π", "e", "(", ")", "√(",
    "7", "8", "9", "/", "^",
    "4", "5", "6", "*", "%",
    "1", "2", "3", "-", "+",
    "0", ".", "C", "="
  ];

  const formatInput = (val) => {
    if (val === "π") return handleClick("pi");
    if (val === "√(") return handleClick("sqrt(");
    if (val === "C") return clear();
    if (val === "=") return calculate();
    handleClick(val);
  };

  const getButtonStyle = (btn) => {
    if (btn === "=")
      return "col-span-2 bg-gray-300 text-black hover:bg-white";
    if (btn === "C")
      return "bg-red-600 hover:bg-red-500 text-white";
    return "bg-gray-700 hover:bg-gray-600 text-white";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-500">
      <div className="bg-gray-800 p-6 rounded-2xl shadow-2xl w-96 border border-gray-700">
        <h1 className="text-xl font-semibold mb-4 text-center text-gray-200">
          Scientific Calculator
        </h1>

        {/* Display */}
        <div className="bg-gray-900 p-4 rounded-xl mb-4 break-all border border-gray-700">
          <div className="text-sm text-gray-400">
            {expression || "0"}
          </div>
          <div className="text-2xl mt-2 text-green-400">
            {result}
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-5 gap-3">
          {buttons.map((btn, index) => (
            <button
              key={index}
              onClick={() => formatInput(btn)}
              className={`p-3 rounded-lg text-sm font-medium
                transition-all duration-150
                transform active:scale-90
                active:shadow-[0_0_15px_rgba(255,255,255,0.8)]
                hover:shadow-[0_0_10px_rgba(255,255,255,0.4)]
                ${getButtonStyle(btn)}
              `}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
