import { Favorite } from "../models/Favorite.js";
import { Handbag } from "../models/Handbag.js";
import { mapHandbagListItem } from "../utils/mapper.js";

const resolveUserId = (req) => {
  const fromHeader = req.header("x-user-id");
  const fromQuery = req.query.userId;
  const fromBody = req.body?.userId;
  const userId = (fromHeader ?? fromQuery ?? fromBody ?? "").toString().trim();
  return userId.length > 0 ? userId : "guest";
};

export const getFavorites = async (req, res, next) => {
  try {
    const userId = resolveUserId(req);
    const searchValue = (req.query.search ?? "").toString().trim().toLowerCase();

    const records = await Favorite.find({ userId })
      .populate("handbag")
      .sort({ createdAt: -1 })
      .lean();

    const handbags = records
      .filter((entry) => Boolean(entry.handbag))
      .map((entry) => ({
        ...mapHandbagListItem(entry.handbag),
        favoriteAddedAt: entry.createdAt,
      }))
      .filter((item) =>
        searchValue.length === 0
          ? true
          : item.handbagName.toLowerCase().includes(searchValue),
      );

    res.json(handbags);
  } catch (error) {
    next(error);
  }
};

export const addFavorite = async (req, res, next) => {
  try {
    const userId = resolveUserId(req);
    const handbagId = String(req.body?.handbagId ?? "").trim();

    if (!handbagId) {
      return res.status(400).json({ message: "handbagId is required." });
    }

    const handbag = await Handbag.findOne({ externalId: handbagId });
    if (!handbag) {
      return res.status(404).json({ message: "Handbag not found." });
    }

    const existing = await Favorite.findOne({ userId, handbag: handbag._id });
    if (existing) {
      return res.status(200).json({ message: "Already in favorites." });
    }

    await Favorite.create({ userId, handbag: handbag._id });

    res.status(201).json({ message: "Added to favorites." });
  } catch (error) {
    next(error);
  }
};

export const deleteFavorite = async (req, res, next) => {
  try {
    const userId = resolveUserId(req);
    const handbagId = String(req.params.handbagId ?? "").trim();
    const handbag = await Handbag.findOne({ externalId: handbagId });

    if (!handbag) {
      return res.status(404).json({ message: "Handbag not found." });
    }

    const result = await Favorite.findOneAndDelete({
      userId,
      handbag: handbag._id,
    });

    if (!result) {
      return res.status(404).json({ message: "Favorite not found." });
    }

    res.json({ message: "Removed from favorites." });
  } catch (error) {
    next(error);
  }
};

export const clearFavorites = async (req, res, next) => {
  try {
    const userId = resolveUserId(req);
    const result = await Favorite.deleteMany({ userId });
    res.json({ message: "Favorites cleared.", deletedCount: result.deletedCount });
  } catch (error) {
    next(error);
  }
};
