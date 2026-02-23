import mongoose from "mongoose";

const favoriteSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, trim: true, index: true },
    handbag: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Handbag",
      required: true,
      index: true,
    },
  },
  { timestamps: true },
);

favoriteSchema.index({ userId: 1, handbag: 1 }, { unique: true });

export const Favorite = mongoose.model("Favorite", favoriteSchema);
