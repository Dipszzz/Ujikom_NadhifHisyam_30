import { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import Api from "../services/api";

export default function Booking() {
  const { jadwal_id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [message, setMessage] = useState("");
  const [bookingDone, setBookingDone] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
  const cols = Array.from({ length: 20 }, (_, i) => i + 1);
  const HARGA_TIKET = 40000;

  // Jika datang dari payment sukses
  useEffect(() => {
  // selalu refetch seat
  fetchBookedSeats();

  // jika datang dari payment success → reset state booking
  if (location.state?.paymentSuccess) {
    setSelectedSeats([]);
    setBookingDone(false);
    setBookingId(null);
    setMessage("Pembayaran berhasil");
  }
}, [jadwal_id]);

  const fetchBookedSeats = async () => {
    try {
      const res = await Api.get(`/booking/seats/${jadwal_id}`);
      setBookedSeats(res.data);
    } catch (err) {
      console.error("GET SEAT ERROR:", err);
    }
  };

  const toggleSeat = seatLabel => {
    if (bookedSeats.includes(seatLabel)) return;
    setSelectedSeats(prev => prev.includes(seatLabel) ? prev.filter(s => s !== seatLabel) : [...prev, seatLabel]);
  };

  const handleBooking = async () => {
    try {
      const res = await Api.post("/booking/seats", {
        jadwal_id: Number(jadwal_id),
        kursi: selectedSeats,
        jumlah_tiket: selectedSeats.length,
        total_harga: HARGA_TIKET * selectedSeats.length
      });
      setBookingDone(true);
      setMessage("Booking berhasil!");
      setBookingId(res.data.booking_id);
      fetchBookedSeats();
    } catch (err) {
      setMessage("Gagal booking");
    }
  };

  const handleEdit = async () => {
    try {
      await Api.put("/booking/seats/cancel", {
        jadwal_id: Number(jadwal_id),
        kursi: selectedSeats
      });

      setBookingDone(false);
      setSelectedSeats([]);
      setBookingId(null);
      setMessage("Booking dibatalkan");

      fetchBookedSeats(); 

    } catch (err) {
      console.error(err);
      setMessage("Gagal membatalkan booking");
    }
  };

  const handleLanjutBayar = () => {
    navigate("/payment", {
      state: {
        booking_id: bookingId,
        seats: selectedSeats,
        total: HARGA_TIKET * selectedSeats.length,
        jadwal_id: Number(jadwal_id)
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F4EF] px-4 py-20 text-gray-800 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-12">
          <span className="text-sm font-semibold tracking-widest text-[#B6914B] uppercase">
            Dipsinema30 Booking
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#4A3B2A] mt-3 tracking-wide">
            Pilih Kursi Anda
          </h2>
        </div>

        {/* SEAT CONTAINER */}
        <div className="bg-white rounded-3xl shadow-2xl border border-[#E6D3A3] p-6 sm:p-12">
          {/* LAYAR */}
          <div className="mb-10">
            <div className="h-2 bg-gradient-to-r from-[#C6A76D] to-[#B6914B] rounded-full mb-3" />
            <p className="text-center text-sm sm:text-base font-semibold text-gray-500 tracking-wide">
              LAYAR BIOSKOP
            </p>
          </div>

          {/* SEAT GRID */}
          <div className="flex flex-col gap-3 mb-10">
            {rows.map(row => (
              <div key={row} className="flex flex-col sm:flex-row text-gray-100 justify-center gap-2 sm:gap-3">

                {/* SHAFF KIRI */}
                <div className="flex justify-center gap-[2px] sm:gap-1 flex-nowrap sm:flex-wrap ">
                  {cols.slice(0, 10).map(col => {
                    const seatLabel = `${row}${col}`;
                    return (
                      <button
                        key={seatLabel}
                        onClick={() => toggleSeat(seatLabel)}
                        disabled={bookedSeats.includes(seatLabel)}
                        className={`w-6 h-6 text-[9px] sm:w-9 sm:h-9 sm:text-sm font-semibold rounded
                ${bookedSeats.includes(seatLabel) ? "bg-red-500" :
                            selectedSeats.includes(seatLabel) ? "bg-yellow-500" : "bg-green-500"}`}
                      >
                        {seatLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="w-2 sm:w-6"></div>

                {/* SHAFF KANAN */}
                <div className="flex justify-center gap-[2px] sm:gap-1 flex-nowrap sm:flex-wrap">
                  {cols.slice(10, 20).map(col => {
                    const seatLabel = `${row}${col}`;
                    return (
                      <button
                        key={seatLabel}
                        onClick={() => toggleSeat(seatLabel)}
                        disabled={bookedSeats.includes(seatLabel)}
                        className={`w-6 h-6 text-[9px] sm:w-9 sm:h-9 sm:text-sm font-semibold rounded
                ${bookedSeats.includes(seatLabel) ? "bg-red-500" :
                            selectedSeats.includes(seatLabel) ? "bg-yellow-500" : "bg-green-500"}`}
                      >
                        {seatLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* RINGKASAN */}
          <div className="bg-[#F3EBD8] rounded-2xl p-6 text-center mb-10 shadow-inner">
            <p className="text-sm text-gray-700 mb-2 tracking-wide">Kursi Dipilih</p>
            <p className="font-bold text-[#4A3B2A] text-lg sm:text-xl mb-2 tracking-wider">
              {selectedSeats.join(", ") || "-"}
            </p>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#B6914B] tracking-wider">
              Rp {(HARGA_TIKET * selectedSeats.length).toLocaleString("id-ID")}
            </p>
          </div>

          {/* BUTTON */}
          {!bookingDone ? (
            <button
              onClick={handleBooking}
              className="w-full sm:w-1/2 mx-auto block bg-gradient-to-r from-[#C6A76D] to-[#B6914B] hover:brightness-110 text-white px-6 py-3 rounded-full font-semibold text-lg sm:text-xl transition"
            >
              Booking Sekarang
            </button>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleEdit}
                className="px-6 py-3 rounded-full border border-[#B6914B] font-semibold text-[#4A3B2A] hover:bg-[#F3EBD8] text-lg sm:text-xl transition"
              >
                Edit
              </button>
              <button
                onClick={handleLanjutBayar}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-[#C6A76D] to-[#B6914B] font-semibold text-white hover:brightness-110 text-lg sm:text-xl transition"
              >
                Lanjut Bayar →
              </button>
            </div>
          )}

          {message && (
            <p className="mt-6 text-center text-base font-semibold text-[#B6914B] tracking-wide">
              {message}
            </p>
          )}

          <div className="text-center mt-16">
            <button
              onClick={() => navigate(-1)}
              className="text-sm font-semibold text-[#B6914B] hover:underline"
            >
              ← Kembali pilih Jadwal
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
