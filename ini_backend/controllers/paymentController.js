import midtransClient from "midtrans-client";
import db from "../config/db.js";

// Buat transaksi Midtrans
export const createTransaction = async (req, res) => {
  try {
    const { booking_id, total } = req.body;

    if (!booking_id || !total) {
      return res.status(400).json({ message: "Data payment tidak lengkap" });
    }

    const order_id = `ORDER-${Date.now()}`;

    // simpan payment
    await db.query(
      `INSERT INTO payments (order_id, booking_id, total, status)
       VALUES (?, ?, ?, 'pending')`,
      [order_id, booking_id, total]
    );

    // simpan order_id ke booking
    await db.query(
      `UPDATE bookings SET order_id=? WHERE id=?`,
      [order_id, booking_id]
    );

    const snap = new midtransClient.Snap({
      isProduction: false,
      serverKey: process.env.MIDTRANS_SERVER_KEY
    });

    const transaction = await snap.createTransaction({
      transaction_details: {
        order_id,
        gross_amount: total
      }
    });

    res.json({
      token: transaction.token,
      order_id
    });

  } catch (err) {
    console.error("MIDTRANS ERROR:", err.message);
    res.status(500).json({ message: "Midtrans error" });
  }
};

// Update status payment & booking, simpan transaction_id
export const updatePaymentStatus = async (req, res) => {
  try {
    const { order_id, transaction_id } = req.body;

    // Update payment
    await db.query(
      `UPDATE payments 
       SET status='success', transaction_id=? 
       WHERE order_id=?`,
      [transaction_id || null, order_id]
    );

    // Update booking
    await db.query(
      `UPDATE bookings 
       SET status='paid' 
       WHERE order_id=?`,
      [order_id]
    );

    res.json({ message: "Payment sukses, booking terupdate" });

  } catch (err) {
    console.error("UPDATE PAYMENT ERROR:", err);
    res.status(500).json({ message: "Update gagal" });
  }
};
