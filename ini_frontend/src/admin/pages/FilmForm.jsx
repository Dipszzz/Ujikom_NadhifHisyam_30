import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Api from "../../services/api";

export default function FilmForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    genre: "",
    description: "",
    poster: "",
    duration: ""
  });

  const isEdit = Boolean(id);

  useEffect(() => {
    if (isEdit) {
      Api.get(`/films/${id}`).then(res => setForm(res.data));
    }
  }, [id]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (isEdit) {
      await Api.put(`/films/${id}`, form);
    } else {
      await Api.post("/films", form);
    }
    navigate("/admin/films");
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-10 rounded-3xl shadow-lg border border-[#E6D3A3]">
      <h2 className="text-3xl font-extrabold mb-8 text-center text-[#B6914B]">
        {isEdit ? "Edit Film" : "Tambah Film"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input label="Judul Film" name="title" value={form.title} onChange={handleChange} placeholder="Masukkan judul film" />
        <Input label="Genre" name="genre" value={form.genre} onChange={handleChange} placeholder="Masukkan genre" />
        <Input label="URL Poster" name="poster" value={form.poster} onChange={handleChange} placeholder="Masukkan URL poster" />
        <Input label="Durasi (menit)" name="duration" value={form.duration} onChange={handleChange} placeholder="Contoh: 120" type="number" />
        <Textarea label="Deskripsi" name="description" value={form.description} onChange={handleChange} placeholder="Masukkan deskripsi film" />

        <div className="flex justify-between pt-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3 rounded-full border border-gray-400 text-gray-700 font-semibold hover:bg-gray-100 transition"
          >
            Kembali
          </button>

          <button
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-[#C6A76D] to-[#B6914B] rounded-full text-white font-semibold hover:scale-105 transition-transform"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}

// ======================
// COMPONENT INPUT & TEXTAREA
// ======================
const Input = ({ label, ...props }) => (
  <div className="flex flex-col">
    <label className="mb-2 font-semibold text-gray-700">{label}</label>
    <input
      {...props}
      className="input-admin border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#B6914B] focus:border-transparent transition"
    />
  </div>
);

const Textarea = ({ label, ...props }) => (
  <div className="flex flex-col">
    <label className="mb-2 font-semibold text-gray-700">{label}</label>
    <textarea
      {...props}
      className="input-admin border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#B6914B] focus:border-transparent transition resize-none"
    />
  </div>
);
