import db from "../config/db.js";

// CREATE BOOKING
export const createBooking = async (req, res) => {
  try {
    const { jadwal_id, kursi, jumlah_tiket, total_harga } = req.body;

    if (!jadwal_id || !kursi?.length) {
      return res.status(400).json({ message: "Data booking tidak lengkap" });
    }

    const [result] = await db.query(
      `INSERT INTO bookings 
       (jadwal_id, kursi, jumlah_tiket, total_harga, status)
       VALUES (?, ?, ?, ?, 'pending')`,
      [jadwal_id, kursi.join(","), jumlah_tiket, total_harga]
    );

    res.json({
      message: "Booking berhasil",
      booking_id: result.insertId
    });

  } catch (err) {
    console.error("BOOKING ERROR:", err);
    res.status(500).json({ message: "Booking gagal" });
  }
};

// GET SEAT YANG SUDAH DIBAYAR
export const getBookedSeats = async (req, res) => {
  try {
    const { jadwal_id } = req.params;

    const [rows] = await db.query(
      `SELECT kursi FROM bookings WHERE jadwal_id=? AND status='paid'`,
      [jadwal_id]
    );

    const seats = rows.flatMap(r => r.kursi.split(","));
    res.json(seats);

  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil seat" });
  }
};

// CANCEL BOOKING 
export const cancelBooking = async (req, res) => {
  try {
    const { jadwal_id, kursi } = req.body;

    if (!jadwal_id || !kursi) {
      return res.status(400).json({
        message: "jadwal_id dan kursi wajib diisi"
      });
    }

    const [result] = await db.query(
      `UPDATE bookings
       SET status='cancelled'
       WHERE jadwal_id = ?
       AND FIND_IN_SET(?, kursi)
       AND status = 'paid'`,
      [jadwal_id, kursi]
    );

    if (result.affectedRows === 0) {
      return res.json({
        message: "Tidak ada booking aktif untuk kursi tersebut"
      });
    }

    res.json({
      message: "Booking berhasil dibatalkan, kursi kembali tersedia",
      affected: result.affectedRows
    });

  } catch (err) {
    console.error("CANCEL ERROR:", err);
    res.status(500).json({ message: "Gagal cancel booking" });
  }
};

