import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, trim: true, required: true },
    author: { type: String, trim: true, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false },
);

const handbagSchema = new mongoose.Schema(
  {
    externalId: { type: String, required: true, unique: true, index: true },
    handbagName: { type: String, required: true, trim: true },
    cost: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, trim: true },
    color: { type: [String], default: [] },
    gender: { type: Boolean, default: true },
    uri: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    percentOff: { type: Number, required: true, min: 0, max: 1 },
    feedback: { type: [feedbackSchema], default: [] },
  },
  { timestamps: true },
);

export const Handbag = mongoose.model("Handbag", handbagSchema);
