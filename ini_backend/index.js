import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import filmRoute from "./routes/filmRoute.js";
import jadwalRoute from "./routes/jadwalRoute.js";
import bookingRoute from "./routes/bookingRoute.js";
import paymentRoute from "./routes/paymentRoute.js";

// LOAD ENV SEBELUM APAPUN
dotenv.config();

if (!process.env.MIDTRANS_SERVER_KEY) {
  console.error("❌ MIDTRANS_SERVER_KEY TIDAK TERBACA");
  process.exit(1);
}

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/films", filmRoute);
app.use("/jadwal", jadwalRoute);
app.use("/booking", bookingRoute);
app.use("/payment", paymentRoute);

app.listen(PORT, () => {
  console.log("✅ MIDTRANS READY");
  console.log(`Server running on port ${PORT}`);
});
