export const calculateRatingSummary = (feedback = []) => {
  const byStar = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let totalScore = 0;

  for (const item of feedback) {
    const rounded = Math.max(1, Math.min(5, Math.round(item.rating)));
    byStar[rounded] += 1;
    totalScore += rounded;
  }

  const total = feedback.length;
  const average = total > 0 ? Number((totalScore / total).toFixed(1)) : 0;

  return { average, total, byStar };
};
