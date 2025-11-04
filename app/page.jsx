// "use client";
// import { useState } from "react";
// import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

// export default function Home() {
//   const qaData = [
//     { question: "What is React?", answer: "React is a JavaScript library for building user interfaces." },
//     { question: "What is Next.js?", answer: "Next.js is a React framework for building full-stack web applications." },
//     { question: "What is Tailwind CSS?", answer: "Tailwind CSS is a utility-first CSS framework for rapid UI development." },
//     { question: "What is Node.js?", answer: "Node.js is a JavaScript runtime built on Chrome's V8 engine for server-side development." },
//   ];

//   const [current, setCurrent] = useState(0);
//   const [flipped, setFlipped] = useState(false);

//   const handleNext = () => {
//     if (current < qaData.length - 1) {
//       setFlipped(false);
//       setCurrent(current + 1);
//     }
//   };

//   const handlePrev = () => {
//     if (current > 0) {
//       setFlipped(false);
//       setCurrent(current - 1);
//     }
//   };

//   const progress = ((current + 1) / qaData.length) * 100;

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-4">
//       {/* Grid layout: Prev | Card | Next */}
//       <div className="grid grid-cols-3 items-center gap-4 w-full max-w-3xl">
//         {/* Prev Button */}
//         <div className="flex justify-center">
//           <button
//             onClick={handlePrev}
//             disabled={current === 0}
//             className="p-3 rounded-full bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
//           >
//             <FaArrowLeft />
//           </button>
//         </div>

//         {/* Flip Card */}
//         <div
//           className={`relative w-72 h-44 md:w-96 md:h-56 bg-white shadow-xl rounded-xl cursor-pointer transition-transform duration-500 transform ${
//             flipped ? "rotate-y-180" : ""
//           } [transform-style:preserve-3d] justify-self-center`}
//           onClick={() => setFlipped(!flipped)}
//         >
//           {/* Front Side */}
//           <div className="absolute w-full h-full flex items-center justify-center text-center text-lg md:text-xl font-semibold text-gray-800 bg-white rounded-xl p-4 [backface-visibility:hidden]">
//             {qaData[current].question}
//           </div>

//           {/* Back Side */}
//           <div className="absolute w-full h-full flex items-center justify-center text-center text-base md:text-lg text-gray-700 bg-yellow-100 rounded-xl p-4 rotate-y-180 [backface-visibility:hidden]">
//             {qaData[current].answer}
//           </div>
//         </div>

//         {/* Next Button */}
//         <div className="flex justify-center">
//           <button
//             onClick={handleNext}
//             disabled={current === qaData.length - 1}
//             className="p-3 rounded-full bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
//           >
//             <FaArrowRight />
//           </button>
//         </div>
//       </div>

//       {/* Progress Bar */}
//       <div className="w-3/4 md:w-1/2 mt-8 bg-gray-300 rounded-full h-3 overflow-hidden">
//         <div
//           className="bg-blue-500 h-full transition-all duration-500"
//           style={{ width: `${progress}%` }}
//         ></div>
//       </div>

//       {/* Card Counter */}
//       <p className="mt-3 text-gray-700 font-medium">
//         {current + 1} / {qaData.length}
//       </p>
//     </div>
//   );
// }


"use client";
import { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function Home() {
  const qaData = [
    { question: "What is React?", answer: "React is a JavaScript library for building user interfaces." },
    { question: "What is Next.js?", answer: "Next.js is a React framework for building full-stack web applications." },
    { question: "What is Tailwind CSS?", answer: "Tailwind CSS is a utility-first CSS framework for rapid UI development." },
    { question: "What is Node.js?", answer: "Node.js is a JavaScript runtime built on Chrome's V8 engine for server-side development." },
  ];

  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const handleNext = () => {
    if (current < qaData.length - 1) {
      setFlipped(false);
      setCurrent(current + 1);
    }
  };

  const handlePrev = () => {
    if (current > 0) {
      setFlipped(false);
      setCurrent(current - 1);
    }
  };

  const handleReturn = () => {
    setFlipped(false);
    setCurrent(0);
  };

  const progress = ((current + 1) / qaData.length) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-4">
      {/* Card and Arrows */}
      <div className="flex items-center justify-center gap-4 md:gap-8 w-full max-w-4xl">
        {/* Prev Button */}
        <button
          onClick={handlePrev}
          disabled={current === 0}
          className="p-3 md:p-4 rounded-full bg-white shadow-md text-gray-800 hover:bg-gray-100 disabled:opacity-40 transition"
        >
          <FaArrowLeft size={20} />
        </button>

        {/* Flip Card */}
        <div
          className={`relative w-72 h-44 md:w-96 md:h-60 bg-gray-900 text-white shadow-2xl rounded-3xl cursor-pointer transition-transform duration-500 transform ${
            flipped ? "rotate-y-180" : ""
          } [transform-style:preserve-3d]`}
          onClick={() => setFlipped(!flipped)}
        >
          {/* Front Side */}
          <div className="absolute w-full h-full flex flex-col items-center justify-center text-center text-lg md:text-xl font-medium px-4 [backface-visibility:hidden]">
            <p>{qaData[current].question}</p>
            <span className="text-sm md:text-base text-gray-300 mt-4 italic">
              See Answer
            </span>
          </div>

          {/* Back Side */}
          <div className="absolute w-full h-full flex items-center justify-center text-center text-base md:text-lg bg-gray-800 rounded-3xl px-4 rotate-y-180 [backface-visibility:hidden]">
            {qaData[current].answer}
          </div>
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={current === qaData.length - 1}
          className="p-3 md:p-4 rounded-full bg-white shadow-md text-gray-800 hover:bg-gray-100 disabled:opacity-40 transition"
        >
          <FaArrowRight size={20} />
        </button>
      </div>

      {/* Return + Progress + Counter */}
      <div className="flex items-center justify-between w-full max-w-md mt-8 gap-4">
        <button
          onClick={handleReturn}
          className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition text-sm md:text-base"
        >
          Return
        </button>

        {/* Progress Bar */}
        <div className="flex-1 mx-4 bg-gray-300 rounded-full h-2 overflow-hidden">
          <div
            className="bg-blue-500 h-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Counter */}
        <p className="text-gray-700 text-sm md:text-base font-medium">
          {current + 1} / {qaData.length} cards
        </p>
      </div>
    </div>
  );
}
