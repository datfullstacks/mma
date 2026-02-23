import { Handbag } from "../models/Handbag.js";
import { mapHandbagDetail, mapHandbagListItem } from "../utils/mapper.js";
import { syncHandbags } from "../services/syncService.js";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const getBrands = async (_req, res, next) => {
  try {
    const brands = await Handbag.distinct("brand");
    const ordered = brands.filter(Boolean).sort((a, b) => a.localeCompare(b));
    res.json(ordered);
  } catch (error) {
    next(error);
  }
};

export const getHandbags = async (req, res, next) => {
  try {
    const { brand, search } = req.query;
    const filter = {};

    if (brand) {
      filter.brand = brand;
    }

    if (search) {
      filter.handbagName = { $regex: escapeRegex(search), $options: "i" };
    }

    const handbags = await Handbag.find(filter)
      .sort({ cost: -1, handbagName: 1 })
      .lean();

    res.json(handbags.map(mapHandbagListItem));
  } catch (error) {
    next(error);
  }
};

export const getHandbagById = async (req, res, next) => {
  try {
    const handbag = await Handbag.findOne({ externalId: req.params.id }).lean();

    if (!handbag) {
      return res.status(404).json({ message: "Handbag not found." });
    }

    res.json(mapHandbagDetail(handbag));
  } catch (error) {
    next(error);
  }
};

export const triggerSync = async (_req, res, next) => {
  try {
    const result = await syncHandbags();
    res.json({ message: "Sync completed.", ...result });
  } catch (error) {
    next(error);
  }
};
