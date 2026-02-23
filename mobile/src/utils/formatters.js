export const toCurrency = (value) =>
  `$${Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const toPercent = (value) => `${Math.round(Number(value || 0) * 100)}%`;

export const toStars = (value) => {
  const rounded = Math.max(0, Math.min(5, Math.round(value || 0)));
  return "★".repeat(rounded) + "☆".repeat(5 - rounded);
};
