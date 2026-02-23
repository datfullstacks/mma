import { Router } from "express";
import {
  addFavorite,
  clearFavorites,
  deleteFavorite,
  getFavorites,
} from "../controllers/favoriteController.js";

const router = Router();

router.get("/", getFavorites);
router.post("/", addFavorite);
router.delete("/", clearFavorites);
router.delete("/:handbagId", deleteFavorite);

export default router;
