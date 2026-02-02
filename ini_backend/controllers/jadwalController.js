import db from "../config/db.js";

// =======================
// GET jadwal berdasarkan film
// =======================
// GET jadwal by film_id (optional tanggal)
export const GetJadwalByFilm = async (req, res) => {
  try {
    const { film_id } = req.params;
    const { tanggal } = req.query;

    let query = "SELECT * FROM jadwal WHERE film_id = ?";
    const params = [film_id];

    if (tanggal) {
      query += " AND tanggal = ?";
      params.push(tanggal);
    }

    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// =======================
// CREATE satu jadwal
// =======================
export const CreateJadwal = async (req, res) => {
  try {
    let { film_id, tanggal, jam } = req.body;

    // FIX FORMAT TANGGAL
    tanggal = tanggal.split("T")[0];

    await db.query(
      "INSERT INTO jadwal (film_id, tanggal, jam) VALUES (?, ?, ?)",
      [film_id, tanggal, jam]
    );

    res.json({ message: "Jadwal berhasil ditambahkan" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =======================
// UPDATE jadwal
// =======================
export const UpdateJadwal = async (req, res) => {
  try {
    const { id } = req.params;
    const { tanggal, jam } = req.body;

    const [result] = await db.query(
      "UPDATE jadwal SET tanggal = ?, jam = ? WHERE id = ?",
      [tanggal, jam, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Jadwal tidak ditemukan" });
    }

    res.json({ message: "Jadwal berhasil diupdate" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =======================
// DELETE jadwal
// =======================
export const DeleteJadwal = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      "DELETE FROM jadwal WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Jadwal tidak ditemukan" });
    }

    res.json({ message: "Jadwal berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =======================
// GENERATE beberapa jadwal sekaligus
// =======================
export const GenerateJadwal = async (req, res) => {
  try {
    let {
      film_id,
      tanggal_awal,
      jumlah_jadwal,
      jam_awal,
      interval_menit
    } = req.body;

    // FIX FORMAT TANGGAL
    tanggal_awal = tanggal_awal.split("T")[0];

    let jam = new Date(`${tanggal_awal}T${jam_awal}`);

    for (let i = 0; i < jumlah_jadwal; i++) {
      const jamStr = jam.toTimeString().split(" ")[0];

      await db.query(
        "INSERT INTO jadwal (film_id, tanggal, jam) VALUES (?, ?, ?)",
        [film_id, tanggal_awal, jamStr]
      );

      jam = new Date(jam.getTime() + interval_menit * 60000);
    }

    res.json({ message: `Berhasil membuat ${jumlah_jadwal} jadwal` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
