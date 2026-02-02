import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Api from "../../services/api";

// ======================
// Halaman Edit Film + Jadwal
// ======================
export default function FilmEdit() {
  const { id } = useParams(); // film_id
  const navigate = useNavigate();

  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [jadwal, setJadwal] = useState([]);
  const [tanggal, setTanggal] = useState("");
  const [jam, setJam] = useState("");

  // ======================
  // Ambil data film
  // ======================
  const fetchFilm = async () => {
    try {
      const res = await Api.get(`/films/${id}`);
      setFilm(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // ======================
  // Ambil jadwal film
  // ======================
  const fetchJadwal = async () => {
    try {
      const res = await Api.get(`/jadwal/${id}`);
      setJadwal(res.data);
    } catch (error) {
      console.error(error);
      setJadwal([]);
    }
  };

  useEffect(() => {
    fetchFilm();
    fetchJadwal();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!film) return <p>Film tidak ditemukan</p>;

  // ======================
  // Submit tambah jadwal
  // ======================
  const handleAddJadwal = async e => {
    e.preventDefault();
    try {
      await Api.post("/jadwal", { film_id: id, tanggal, jam });
      setTanggal("");
      setJam("");
      fetchJadwal(); // refresh jadwal
    } catch (error) {
      console.error(error);
    }
  };

  // ======================
  // Hapus jadwal
  // ======================
  const handleDeleteJadwal = async jadwalId => {
    if (!confirm("Hapus jadwal ini?")) return;
    try {
      await Api.delete(`/jadwal/${jadwalId}`);
      fetchJadwal();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-lg border border-[#E6D3A3]">
      <button onClick={() => navigate(-1)} className="mb-4 text-gray-700 hover:text-gray-900">
        &larr; Kembali
      </button>

      <h2 className="text-3xl font-bold mb-6 text-[#B6914B]">{film.title}</h2>
      <p className="mb-2"><strong>Genre:</strong> {film.genre}</p>
      <p className="mb-4"><strong>Durasi:</strong> {film.duration} menit</p>
      <p className="mb-6"><strong>Deskripsi:</strong> {film.description}</p>

      {/* ====================== */}
      {/* Form Tambah Jadwal */}
      {/* ====================== */}
      <form onSubmit={handleAddJadwal} className="flex gap-4 mb-6">
        <input type="date" value={tanggal} onChange={e => setTanggal(e.target.value)} className="input-admin" />
        <input type="time" value={jam} onChange={e => setJam(e.target.value)} className="input-admin" />
        <button type="submit" className="px-6 bg-[#B6914B] text-white rounded-full font-semibold">
          Tambah Jadwal
        </button>
      </form>

      {/* ====================== */}
      {/* List Jadwal */}
      {/* ====================== */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#F3EBD8]">
            <tr>
              <th className="p-4">Tanggal</th>
              <th className="p-4">Jam</th>
              <th className="p-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {jadwal.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-center p-4 text-red-500">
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
                      onClick={() => handleDeleteJadwal(j.id)}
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
