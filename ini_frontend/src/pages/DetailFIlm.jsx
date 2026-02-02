import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Api from "../services/api";

export default function DetailFilm() {
  const { id } = useParams();
  const [jadwal, setJadwal] = useState([]);
  const [tanggalAktif, setTanggalAktif] = useState(null);

  useEffect(() => {
    Api.get(`/jadwal/${id}`)
      .then((res) => {
        setJadwal(res.data);
        if (res.data.length > 0) {
          setTanggalAktif(res.data[0].tanggal);
        }
      })
      .catch(console.log);
  }, [id]);

  const formatTanggal = (tanggal) => {
    const date = new Date(tanggal);
    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
    });
  };

  const formatJam = (jam) => {
    const date = new Date(`1970-01-01T${jam}`);
    return `${date
      .getHours()
      .toString()
      .padStart(2, "0")}.${date
      .getMinutes()
      .toString()
      .padStart(2, "0")} WIB`;
  };

  // Ambil tanggal unik
  const tanggalList = [...new Set(jadwal.map((item) => item.tanggal))];

  // Filter jadwal berdasarkan tanggal aktif
  const jadwalFilter = jadwal.filter(
    (item) => item.tanggal === tanggalAktif
  );

  return (
    <div className="bg-[#F7F4EF] min-h-screen px-4 py-20 text-gray-800">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest text-[#B6914B] uppercase">
            Dipsinema30 Schedule
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#4A3B2A] mt-3">
            Pilih Jadwal Tayang
          </h2>
        </div>

        {/* SORTIR TANGGAL */}
        <div className="flex justify-center gap-4 flex-wrap mb-14">
          {tanggalList.map((tgl) => (
            <button
              key={tgl}
              onClick={() => setTanggalAktif(tgl)}
              className={`
                px-6 py-3 rounded-full text-sm font-semibold transition
                ${
                  tanggalAktif === tgl
                    ? "bg-gradient-to-r from-[#C6A76D] to-[#B6914B] text-white shadow-lg"
                    : "bg-white text-[#4A3B2A] border border-[#E6D3A3] hover:bg-[#F3EBD8]"
                }
              `}
            >
              {formatTanggal(tgl)}
            </button>
          ))}
        </div>

        {/* LIST JADWAL */}
        {jadwalFilter.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#E6D3A3] p-12 text-center">
            <p className="text-gray-500">
              Tidak ada jadwal di tanggal ini
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {jadwalFilter.map((item, index) => {
              const studioNumber = (index % 3) + 1;

              return (
                <div
                  key={item.id}
                  className="
                    bg-white
                    rounded-3xl
                    shadow-lg
                    hover:shadow-2xl
                    transition
                    relative
                    overflow-hidden
                  "
                >
                  {/* Accent Line */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#C6A76D] to-[#B6914B]" />

                  <div className="p-8 flex flex-col h-full">

                    {/* FORMAT & STUDIO */}
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F3EBD8] text-[#4A3B2A]">
                        2D
                      </span>
                      <span className="text-xs font-medium text-gray-500">
                        Studio {studioNumber}
                      </span>
                    </div>

                    {/* JAM */}
                    <p className="text-center text-3xl font-extrabold text-[#4A3B2A] mb-4 tracking-wide">
                      {formatJam(item.jam)}
                    </p>

                    {/* INFO TAMBAHAN */}
                    <div className="flex justify-between text-sm text-gray-600 mb-6">
                      <span>Durasi ±120 menit</span>
                      <span className="font-semibold text-[#B6914B]">
                        Rp 40.000
                      </span>
                    </div>

                    {/* BUTTON */}
                    <Link
                      to={`/booking/${item.id}`}
                      className="
                        mt-auto
                        bg-gradient-to-r
                        from-[#C6A76D]
                        to-[#B6914B]
                        text-white
                        py-3
                        rounded-full
                        text-center
                        font-semibold
                        hover:brightness-110
                        transition
                      "
                    >
                      Booking Sekarang →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* BACK */}
        <div className="text-center mt-16">
          <Link
            to="/"
            className="text-sm font-semibold text-[#B6914B] hover:underline"
          >
            ← Kembali ke Home
          </Link>
        </div>
      </div>
    </div>
  );
}
