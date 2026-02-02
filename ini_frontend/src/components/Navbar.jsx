import { useState, useEffect, useRef } from "react";

export default function Navbar({ scrollTo, filmRef, bookingRef }) {
  const [openMenu, setOpenMenu] = useState(false);
  const [visible, setVisible] = useState(true); // untuk track visibility navbar
  const lastScrollY = useRef(0); // simpan posisi scroll terakhir

  const handleScrollTo = (ref) => {
    scrollTo(ref);
    setOpenMenu(false); // close menu setelah klik
  };

  // Effect untuk hide/show navbar saat scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        // scroll down → hide
        setVisible(false);
      } else {
        // scroll up → show
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`bg-white/90 backdrop-blur sticky top-0 z-[1000] border-b border-[#E6D3A3] w-full transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#B6914B] rounded-full flex items-center justify-center text-white font-bold">
            D30
          </div>
          <span className="font-bold text-lg text-[#4A3B2A]">Dipsinema30</span>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-700">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hover:text-[#B6914B]"
          >
            Home
          </button>
          <button onClick={() => handleScrollTo(filmRef)} className="hover:text-[#B6914B]">
            Film
          </button>
          <button onClick={() => handleScrollTo(bookingRef)} className="hover:text-[#B6914B]">
            Jadwal
          </button>
        </div>

        {/* HAMBURGER */}
        <button
          onClick={() => setOpenMenu((prev) => !prev)}
          className="md:hidden flex flex-col gap-1 z-[1010] relative"
        >
          <span className="w-6 h-0.5 bg-gray-700" />
          <span className="w-6 h-0.5 bg-gray-700" />
          <span className="w-6 h-0.5 bg-gray-700" />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-t border-[#E6D3A3] ${
          openMenu ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-4 gap-4 text-sm font-semibold text-gray-700">
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              setOpenMenu(false);
            }}
          >
            Home
          </button>
          <button onClick={() => handleScrollTo(filmRef)}>Film</button>
          <button onClick={() => handleScrollTo(bookingRef)}>Jadwal</button>
        </div>
      </div>
    </nav>
  );
}
