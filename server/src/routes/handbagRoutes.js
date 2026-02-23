import { Router } from "express";
import {
  getBrands,
  getHandbagById,
  getHandbags,
  triggerSync,
} from "../controllers/handbagController.js";

const router = Router();

router.get("/", getHandbags);
router.get("/brands", getBrands);
router.post("/sync", triggerSync);
router.get("/:id", getHandbagById);

export default router;
