import { useLocation, useNavigate } from "react-router-dom";

const PaymentSummary = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Data pembayaran tidak ditemukan</p>
      </div>
    );
  }

  const { payment, booking } = state;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Pembayaran Berhasil
        </h1>

        <div className="space-y-4">
          <div className="border rounded-lg p-4 bg-gray-50">
            <p className="text-sm text-gray-500">Order ID</p>
            <p className="font-semibold text-gray-800">
              {payment.order_id}
            </p>
          </div>

          <div className="border rounded-lg p-4 bg-gray-50">
            <p className="text-sm text-gray-500">Film</p>
            <p className="font-semibold text-gray-800">
              {booking.judul}
            </p>
          </div>

          <div className="border rounded-lg p-4 bg-gray-50">
            <p className="text-sm text-gray-500">Total Pembayaran</p>
            <p className="text-xl font-bold text-green-600">
              Rp {booking.total_harga}
            </p>
          </div>

          <div className="flex items-center justify-center">
            <span className="px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold text-sm">
              Status: {payment.status}
            </span>
          </div>

          <button
            onClick={() => navigate("/")}
            className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSummary;
