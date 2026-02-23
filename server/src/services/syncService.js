import { Handbag } from "../models/Handbag.js";
import { seedHandbags } from "../data/handbagSeed.js";
import { env } from "../config/env.js";

const toBoolean = (value, fallback = true) =>
  typeof value === "boolean" ? value : fallback;

const toNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const normalizeFeedback = (feedback = []) =>
  feedback
    .map((item) => ({
      rating: Math.max(1, Math.min(5, Math.round(toNumber(item.rating, 4)))),
      comment: String(item.comment ?? "").trim(),
      author: String(item.author ?? "User").trim(),
      createdAt: item.createdAt ? new Date(item.createdAt) : new Date(),
    }))
    .filter((item) => item.comment.length > 0);

const seedById = new Map(seedHandbags.map((item) => [item.id, item]));

const normalizeHandbag = (item, index) => {
  const externalId = String(item.id ?? item.externalId ?? `${index + 1}`);
  const seedFallback = seedById.get(externalId);
  const normalizedFeedback = normalizeFeedback(item.feedback ?? []);

  return {
    externalId,
    handbagName: String(
      item.handbagName ?? item.name ?? seedFallback?.handbagName ?? "Unknown Handbag",
    ).trim(),
    cost: toNumber(item.cost, seedFallback?.cost ?? 0),
    category: String(item.category ?? seedFallback?.category ?? "Unknown").trim(),
    color: Array.isArray(item.color)
      ? item.color.map(String)
      : Array.isArray(seedFallback?.color)
        ? seedFallback.color
        : [],
    gender: toBoolean(item.gender, seedFallback?.gender ?? true),
    uri: String(item.uri ?? seedFallback?.uri ?? "").trim(),
    brand: String(item.brand ?? seedFallback?.brand ?? "Unknown").trim(),
    percentOff: Math.max(
      0,
      Math.min(1, toNumber(item.percentOff, seedFallback?.percentOff ?? 0)),
    ),
    feedback:
      normalizedFeedback.length > 0
        ? normalizedFeedback
        : normalizeFeedback(seedFallback?.feedback ?? []),
  };
};

const fetchRemoteHandbags = async () => {
  if (!env.mockApiUrl) {
    return [];
  }

  try {
    const response = await fetch(env.mockApiUrl);
    if (!response.ok) {
      return [];
    }
    const payload = await response.json();
    return Array.isArray(payload) ? payload : [];
  } catch {
    return [];
  }
};

export const syncHandbags = async () => {
  const remote = await fetchRemoteHandbags();
  const source = remote.length > 0 ? remote : seedHandbags;

  const normalized = source.map((item, index) => normalizeHandbag(item, index));
  const operations = normalized.map((item) => ({
    updateOne: {
      filter: { externalId: item.externalId },
      update: { $set: item },
      upsert: true,
    },
  }));

  if (operations.length > 0) {
    await Handbag.bulkWrite(operations);
  }

  return {
    total: operations.length,
    source: remote.length > 0 ? "mockapi" : "seed",
  };
};
