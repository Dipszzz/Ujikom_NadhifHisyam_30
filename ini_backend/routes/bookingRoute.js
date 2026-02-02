import express from "express";
import {
  createBooking,
  getBookedSeats,
  cancelBooking
} from "../controllers/bookingController.js";

const router = express.Router();

router.post("/seats", createBooking);
router.get("/seats/:jadwal_id", getBookedSeats);
router.put("/seats/cancel", cancelBooking); 

export default router;
