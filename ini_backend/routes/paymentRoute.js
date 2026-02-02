import express from "express";
import {
  createTransaction,
  updatePaymentStatus
} from "../controllers/paymentController.js";

const router = express.Router();

router.post("/create", createTransaction);
router.post("/update-status", updatePaymentStatus);

export default router;
