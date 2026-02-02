import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Api from "../services/api";

export default function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  if (!state?.booking_id) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 font-semibold">
        Data booking tidak tersedia
      </div>
    );
  }

  const { booking_id, seats, total, jadwal_id } = state;

  const handlePayment = async () => {
    try {
      setLoading(true);

      const res = await Api.post("/payment/create", {
        booking_id,
        total,
      });

      const { token, order_id } = res.data;

      window.snap.pay(token, {
        onSuccess: async (result) => {
          await Api.post("/payment/update-status", {
            order_id,
            transaction_id: result.transaction_id,
          });

          alert("Pembayaran sukses");

          navigate(`/booking/${jadwal_id}`, {
            replace: true,
            state: { paymentSuccess: true }
          });
        },
        onError: () => alert("Payment gagal"),
        onClose: () => alert("Payment dibatalkan"),
      });
    } catch (err) {
      console.error("PAYMENT ERROR:", err.response?.data);
      alert("Terjadi kesalahan pembayaran");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F4EF] flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md space-y-5">
        <h2 className="text-2xl font-bold text-center">Ringkasan Pembayaran</h2>

        <div className="bg-gray-100 p-4 rounded text-sm space-y-2">
          <p><b>Kursi:</b> {seats.join(", ")}</p>
          <p className="text-lg font-bold text-[#B6914B]">
            Rp {total.toLocaleString("id-ID")}
          </p>
        </div>

        <button
          onClick={handlePayment}
          disabled={loading}
          className="w-full py-3 bg-gradient-to-r from-[#C6A76D] to-[#B6914B] text-white rounded-full font-semibold"
        >
          {loading ? "Memproses..." : "Bayar Sekarang"}
        </button>

        <button
          onClick={() => navigate(-1)}
          className="w-full text-sm text-[#B6914B]"
        >
          ← Kembali
        </button>
      </div>
    </div>
  );
}
