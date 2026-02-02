import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import Api from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  const [films, setFilms] = useState([]);

  const filmRef = useRef(null);
  const bookingRef = useRef(null);

  useEffect(() => {
    Api.get("/films")
      .then(res => setFilms(res.data))
      .catch(console.log);
  }, []);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-[#F7F4EF] min-h-screen text-gray-800 w-full box-border">
      <Navbar scrollTo={scrollTo} filmRef={filmRef} bookingRef={bookingRef} />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        {/* BACKGROUND DECORATION */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#F7F4EF] via-[#EFE8D8] to-[#F7F4EF]" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#E6D3A3]/40 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-24 w-96 h-96 bg-[#B6914B]/20 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

            {/* LEFT CONTENT */}
            <div className="text-center md:text-left">
              <span className="inline-block mb-4 text-xs tracking-widest font-semibold text-[#B6914B] uppercase">
                Cinema Experience
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-[#4A3B2A] mb-6">
                Booking Tiket Bioskop
                <br />
                <span className="text-[#B6914B]">Semudah Sekali Klik</span>
              </h1>
              <p className="text-gray-600 max-w-xl mx-auto md:mx-0 mb-10 leading-relaxed">
                Temukan film favoritmu, lihat jadwal tayang, dan pesan tiket dengan
                cepat tanpa antre. Nikmati pengalaman bioskop modern hanya di
                <strong className="text-[#4A3B2A]"> Dipsinema30</strong>.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button
                  onClick={() => filmRef.current?.scrollIntoView({ behavior: "smooth" })}
                  className="inline-flex justify-center items-center px-8 py-3 rounded-full bg-gradient-to-r from-[#C6A76D] to-[#B6914B] text-white font-semibold text-sm hover:brightness-110 transition"
                >
                  Lihat Film
                </button>
                <button
                  onClick={() => bookingRef.current?.scrollIntoView({ behavior: "smooth" })}
                  className="inline-flex justify-center items-center px-8 py-3 rounded-full border border-[#B6914B] text-[#4A3B2A] font-semibold text-sm hover:bg-[#B6914B]/10 transition"
                >
                  Cara Booking
                </button>
              </div>
            </div>

            {/* RIGHT VISUAL */}
            <div className="relative hidden md:flex justify-center">
              <div className="relative w-80 h-[28rem] rounded-[2.5rem] bg-white shadow-2xl border border-[#E6D3A3] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <img
                  src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
                  alt="Cinema"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="text-xs tracking-widest text-[#F5E6C8] mb-1">
                    NOW SHOWING
                  </p>
                  <h4 className="text-lg font-bold leading-snug">
                    Experience Cinema Like Never Before
                  </h4>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= FILM PREVIEW ================= */}
      <section ref={filmRef} className="max-w-6xl mx-auto px-4 sm:px-6 py-20 overflow-x-hidden">
        <div className="text-center mb-10">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#4A3B2A] mb-3 tracking-tight">
            Film Pilihan Minggu Ini
          </h3>
          <p className="text-sm text-gray-600 max-w-xl mx-auto">
            Deretan film terbaik yang sedang tayang dan paling diminati penonton Cinema26
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 px-0 sm:grid sm:grid-cols-3 md:grid-cols-6 sm:overflow-visible sm:snap-none">
          {films.slice(0, 6).map((film) => (
            <button
              key={film.id}
              onClick={() => bookingRef.current?.scrollIntoView({ behavior: "smooth" })}
              className="group snap-start shrink-0 w-40 sm:w-auto text-left"
            >
              <div className="relative rounded-2xl overflow-hidden bg-white shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl">
                <div className="aspect-[2/3] bg-gray-100 overflow-hidden">
                  {film.poster ? (
                    <img src={film.poster} alt={film.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                      No Poster
                    </div>
                  )}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition" />
                <div className="absolute bottom-0 p-3">
                  <h4 className="text-sm font-semibold text-white line-clamp-2">{film.title}</h4>
                  <span className="block mt-1 text-[10px] text-[#F5E6C8] tracking-wide">
                    Tap untuk booking
                  </span>
                </div>

                {film.genre && (
                  <span className="absolute top-3 left-3 text-[10px] font-semibold bg-[#B6914B]/90 backdrop-blur text-white px-2.5 py-0.5 rounded-full shadow">
                    {film.genre}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-400 text-center mt-4 sm:hidden">
          Geser ke samping untuk melihat film lainnya →
        </p>
      </section>

      {/* ================= BOOKING ================= */}
      <section ref={bookingRef} className="relative min-h-[600px] py-16 overflow-x-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#F7F4EF] via-[#EFE8D8] to-[#F7F4EF]" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#E6D3A3]/40 rounded-full blur-3xl" />
          <div className="absolute top-1/3 -left-24 w-96 h-96 bg-[#B6914B]/20 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-center text-[#4A3B2A] mb-3 tracking-tight">
            Pesan Tiket Sekarang
          </h3>
          <p className="text-sm text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Pilih film favoritmu, lihat jadwal tayang, dan amankan kursimu sebelum kehabisan
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            {films.map(film => (
              <div key={film.id} className="relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition overflow-hidden">
                <div className="flex flex-col sm:flex-row gap-5 p-5 sm:p-6">
                  <div className="w-full sm:w-36 h-56 sm:h-52 rounded-2xl overflow-hidden bg-gray-100">
                    {film.poster ? (
                      <img src={film.poster} alt={film.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                        No Poster
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold mb-2">{film.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-3 mb-3">{film.description || "Deskripsi belum tersedia"}</p>
                      <span className="inline-block text-xs font-semibold text-[#B6914B] border border-[#E6D3A3] px-3 py-1 rounded-full">
                        {film.genre || "Umum"}
                      </span>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <span className="text-xs text-gray-400">DIPSINEMA • 30</span>
                      <Link to={`/film/${film.id}`} className="inline-flex justify-center items-center w-full sm:w-auto bg-gradient-to-r from-[#C6A76D] to-[#B6914B] hover:brightness-110 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition">
                        Lihat Jadwal →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <Footer scrollTo={scrollTo} filmRef={filmRef} bookingRef={bookingRef} />
    </div>
  );
}
