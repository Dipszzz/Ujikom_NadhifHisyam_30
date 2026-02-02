import express from "express";
import upload from "../middlewares/upload.js";
import {
  GetAllFilm,
  GetFilmById,     
  CreateFilm,
  UpdateFilm,
  DeleteFilm
} from "../controllers/filmController.js";

const router = express.Router();

// GET
router.get("/", GetAllFilm);
router.get("/:id", GetFilmById);

// CREATE (pakai multer)
router.post("/", upload.single("poster"), CreateFilm);

// UPDATE (pakai multer)
router.put("/:id", upload.single("poster"), UpdateFilm);

// DELETE
router.delete("/:id", DeleteFilm);

export default router;
