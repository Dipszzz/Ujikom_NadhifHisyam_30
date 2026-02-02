import express from "express";
import {
  GetJadwalByFilm,
  CreateJadwal,
  UpdateJadwal,
  DeleteJadwal,
  GenerateJadwal,
} from "../controllers/jadwalController.js";

const router = express.Router();

router.get("/:film_id", GetJadwalByFilm);
router.post("/", CreateJadwal);
router.put("/:id", UpdateJadwal);
router.delete("/:id", DeleteJadwal);
router.post("/generate", GenerateJadwal);

export default router;
