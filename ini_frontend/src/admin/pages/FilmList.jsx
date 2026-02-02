import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../../services/api";

export default function FilmList() {
  const [films, setFilms] = useState([]);
  const navigate = useNavigate();

  // =====================
  // Ambil semua film
  // =====================
  const fetchFilms = () => {
    Api.get("/films").then(res => setFilms(res.data));
  };

  useEffect(() => {
    fetchFilms();
  }, []);

  // =====================
  // Hapus film
  // =====================
  const handleDelete = async (id) => {
    const confirm = window.confirm("Apakah Anda yakin ingin menghapus film ini?");
    if (!confirm) return;

    try {
      await Api.delete(`/films/${id}`);
      // Refresh list film setelah dihapus
      fetchFilms();
    } catch (error) {
      console.error("Gagal menghapus film:", error);
      alert("Terjadi kesalahan saat menghapus film");
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-extrabold">Data Film</h2>
        <button
          onClick={() => navigate("/admin/films/new")}
          className="px-6 py-2 rounded-full bg-gradient-to-r from-[#C6A76D] to-[#B6914B] text-white font-semibold"
        >
          + Tambah Film
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow border border-[#E6D3A3] overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#F3EBD8]">
            <tr>
              <th className="p-4 text-left">Judul</th>
              <th className="p-4">Genre</th>
              <th className="p-4">Durasi</th>
              <th className="p-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {films.map(film => (
              <tr key={film.id} className="border-t">
                <td className="p-4 font-semibold">{film.title}</td>
                <td className="p-4 text-center">{film.genre}</td>
                <td className="p-4 text-center">{film.duration} menit</td>
                <td className="p-4 text-center space-x-3">
                  <button
                    onClick={() => navigate(`/admin/films/edit/${film.id}`)}
                    className="text-[#B6914B] font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(film.id)}
                    className="text-red-500 font-semibold"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
