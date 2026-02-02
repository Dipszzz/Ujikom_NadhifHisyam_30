import db from "../config/db.js";

// =======================
// GET all films
// =======================
export const GetAllFilm = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM films ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =======================
// GET single film by ID
// =======================
export const GetFilmById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      "SELECT * FROM films WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Film tidak ditemukan" });
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =======================
// CREATE film + auto generate jadwal 3 hari
// =======================
export const CreateFilm = async (req, res) => {
  try {
    const poster = req.file ? `/uploads/${req.file.filename}` : null;
    const { title, genre, description, duration } = req.body;

    // 1️⃣ Insert film
    const [result] = await db.query(
      "INSERT INTO films (title, genre, description, poster, duration) VALUES (?,?,?,?,?)",
      [title, genre, description, poster, duration]
    );

    const film_id = result.insertId;

    // 2️⃣ Auto-generate jadwal (3 hari ke depan)
    const jamList = ["10:00:00", "13:00:00", "16:00:00", "19:00:00"];

    for (let i = 0; i < 3; i++) {
      const tanggal = new Date();
      tanggal.setDate(tanggal.getDate() + i);
      const tanggalStr = tanggal.toISOString().split("T")[0];

      for (const jam of jamList) {
        await db.query(
          "INSERT INTO jadwal (film_id, tanggal, jam) VALUES (?, ?, ?)",
          [film_id, tanggalStr, jam]
        );
      }
    }

    res.json({
      message: "Film & jadwal 3 hari ke depan berhasil dibuat",
      film_id
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =======================
// UPDATE film
// =======================
export const UpdateFilm = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, genre, description, poster, duration } = req.body;

    const [result] = await db.query(
      "UPDATE films SET title=?, genre=?, description=?, poster=?, duration=? WHERE id=?",
      [title, genre, description, poster || null, duration || null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Film tidak ditemukan" });
    }

    res.json({ message: "Film berhasil diupdate" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =======================
// DELETE film + jadwal
// =======================
export const DeleteFilm = async (req, res) => {
  try {
    const { id } = req.params;

    // Hapus jadwal terlebih dahulu
    await db.query("DELETE FROM jadwal WHERE film_id = ?", [id]);

    // Hapus film
    const [result] = await db.query(
      "DELETE FROM films WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Film tidak ditemukan" });
    }

    res.json({ message: "Film & jadwal berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
