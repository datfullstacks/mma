import { calculateRatingSummary } from "./ratings.js";

export const mapHandbagBase = (handbag) => ({
  id: handbag.externalId,
  handbagName: handbag.handbagName,
  cost: handbag.cost,
  category: handbag.category,
  color: handbag.color ?? [],
  gender: handbag.gender,
  uri: handbag.uri,
  brand: handbag.brand,
  percentOff: handbag.percentOff,
  percentOffLabel: `${Math.round((handbag.percentOff ?? 0) * 100)}%`,
});

export const mapHandbagListItem = (handbag) => ({
  ...mapHandbagBase(handbag),
  ratingSummary: calculateRatingSummary(handbag.feedback ?? []),
});

export const mapHandbagDetail = (handbag) => ({
  ...mapHandbagListItem(handbag),
  feedback: (handbag.feedback ?? []).map((item) => ({
    rating: item.rating,
    comment: item.comment,
    author: item.author,
    createdAt: item.createdAt,
  })),
});
