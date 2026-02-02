import React from "react";

export default function Footer({ scrollTo, filmRef, bookingRef }) {
  return (
    <footer className="w-full box-border bg-white/90 backdrop-blur border-t border-[#E6D3A3] text-gray-700 font-sans relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">

        {/* NAVIGATION */}
        <div className="flex flex-col sm:flex-row sm:justify-between items-center mb-6 text-sm w-full">
          <div className="flex gap-4 mb-4 sm:mb-0 flex-wrap justify-center sm:justify-start">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="hover:text-[#B6914B]"
            >
              Home
            </button>
            <button onClick={() => scrollTo(filmRef)} className="hover:text-[#B6914B]">
              Film
            </button>
            <button onClick={() => scrollTo(bookingRef)} className="hover:text-[#B6914B]">
              Jadwal
            </button>
          </div>
          <div className="text-xs sm:text-sm text-gray-500 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Dipsinema30. All rights reserved.
          </div>
        </div>

        {/* SOCIAL / INFO */}
        <div className="flex flex-col sm:flex-row sm:justify-between items-center text-xs sm:text-sm text-gray-500 w-full">
          <p className="mb-2 sm:mb-0 text-center sm:text-left">Jl. Doang Ga Jadian No.30, Jakarta, Indonesia</p>
          <p className="text-center sm:text-left">Email: info@dipsinema30.com | Telp: +62 812 3456 7890</p>
        </div>

      </div>
    </footer>
  );
}
