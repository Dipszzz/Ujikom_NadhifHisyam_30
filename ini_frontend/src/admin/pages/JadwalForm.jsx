import { useState } from "react";
import Api from "../../services/api";

export default function JadwalForm({ film_id, refresh }) {
  const [tanggal, setTanggal] = useState("");
  const [jam, setJam] = useState("");

  const submit = async e => {
    e.preventDefault();
    await Api.post("/jadwal", { film_id, tanggal, jam });
    setTanggal("");
    setJam("");
    refresh();
  };

  return (
    <form onSubmit={submit} className="flex gap-4 mt-6">
      <input type="date" value={tanggal} onChange={e => setTanggal(e.target.value)} className="input-admin" />
      <input type="time" value={jam} onChange={e => setJam(e.target.value)} className="input-admin" />
      <button className="px-6 bg-[#B6914B] text-white rounded-full font-semibold">
        Tambah Jadwal
      </button>
    </form>
  );
}
