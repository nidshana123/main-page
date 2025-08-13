import { useState } from "react";
import { FaBullseye } from "react-icons/fa";
import goalImage from "./image.png"; // ✅ Correct way to import local image

const GoalBox = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Box */}
      <div
        className="bg-blue-900/40 backdrop-blur-md rounded-2xl p-4 border border-blue-700/30 shadow-lg h-[40px] flex items-center justify-center text-white cursor-pointer gap-2 hover:text-cyan-400"
        onClick={() => setIsOpen(true)}
      >
        <FaBullseye className="text-cyan-400 text-lg" />
        My Goal
      </div>

      {/* Popup Modal */}
      {/* Popup Modal */}
{isOpen && (
  <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-lg shadow-lg relative max-w-sm w-full">
      {/* Close Button */}
      <button
        className="absolute top-2 right-2 text-gray-500 hover:text-black text-xl"
        onClick={() => setIsOpen(false)}
      >
        ×
      </button>

      {/* Image */}
      <img src={goalImage} alt="Yaazhan" className="rounded-lg w-full" />

      {/* Name */}
      <h2 className="mt-4 text-center text-2xl font-bold text-gray-800">
        Yaazhan
      </h2>
      </div>
  
  </div>
)}
    </>
  );
};

export default GoalBox;
