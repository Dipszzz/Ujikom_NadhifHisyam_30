import React from "react";

export default function Seat({ label, selected, disabled, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center justify-center
        font-semibold text-white
        rounded
        transition-all duration-200
        ${disabled ? "bg-red-600 cursor-not-allowed" : selected ? "bg-yellow-500" : "bg-green-600"}
        w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10
        text-[0.65rem] sm:text-[0.8rem] md:text-[1rem]
      `}
    >
      {label}
    </button>
  );
}
