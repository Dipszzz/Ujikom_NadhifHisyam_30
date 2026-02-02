import { useEffect, useState } from "react";
import Api from "../../services/api";

export default function Dashboard() {
  const [totalFilm, setTotalFilm] = useState(0);
  const [totalJadwal, setTotalJadwal] = useState(0);
  const [totalBooking, setTotalBooking] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch total film
        const filmRes = await Api.get("/films");
        setTotalFilm(filmRes.data.length);

        // Fetch total jadwal
        const jadwalRes = await Api.get("/jadwal");
        setTotalJadwal(jadwalRes.data.length);

        // Fetch total booking aktif
        const bookingRes = await Api.get("/booking?status=aktif");
        setTotalBooking(bookingRes.data.length);

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-8">Dashboard Admin</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow border border-[#E6D3A3]">
          <p className="text-sm text-gray-500">Total Film</p>
          <h3 className="text-3xl font-bold text-[#B6914B]">
            {loading ? "—" : totalFilm}
          </h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow border border-[#E6D3A3]">
          <p className="text-sm text-gray-500">Total Jadwal</p>
          <h3 className="text-3xl font-bold text-[#B6914B]">
            {loading ? "—" : totalJadwal}
          </h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow border border-[#E6D3A3]">
          <p className="text-sm text-gray-500">Booking Aktif</p>
          <h3 className="text-3xl font-bold text-[#B6914B]">
            {loading ? "—" : totalBooking}
          </h3>
        </div>
      </div>
    </div>
  );
}
