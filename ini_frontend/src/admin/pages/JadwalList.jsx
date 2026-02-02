import { useEffect, useState } from "react";
import Api from "../../services/api";

export default function JadwalList({ film_id }) {
  const [jadwal, setJadwal] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchJadwal = async () => {
    if (!film_id) return;

    setLoading(true);
    try {
      const res = await Api.get(`/jadwal/${film_id}`);
      setJadwal(res.data);
    } catch (error) {
      console.error(error);
      setJadwal([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJadwal();
  }, [film_id]);

  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-8">Jadwal Tayang</h2>

      <div className="bg-white rounded-2xl shadow border border-[#E6D3A3]">
        <table className="w-full text-sm">
          <thead className="bg-[#F3EBD8]">
            <tr>
              <th className="p-4">Tanggal</th>
              <th className="p-4">Jam</th>
              <th className="p-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={3} className="text-center p-6">
                  Loading...
                </td>
              </tr>
            ) : jadwal.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-center p-6 text-gray-500">
                  Tidak ada jadwal
                </td>
              </tr>
            ) : (
              jadwal.map(j => (
                <tr key={j.id} className="border-t text-center">
                  <td className="p-4">{j.tanggal}</td>
                  <td className="p-4">{j.jam}</td>
                  <td className="p-4">
                    <button
                      onClick={async () => {
                        if (confirm("Hapus jadwal ini?")) {
                          await Api.delete(`/jadwal/${j.id}`);
                          fetchJadwal();
                        }
                      }}
                      className="text-red-500 font-semibold"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
