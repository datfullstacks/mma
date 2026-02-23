import { StyleSheet, Text, View } from "react-native";
import { toStars } from "../utils/formatters";

export const RatingBreakdown = ({ ratingSummary }) => {
  const stars = [5, 4, 3, 2, 1];
  const total = ratingSummary?.total ?? 0;
  const byStar = ratingSummary?.byStar ?? {};

  return (
    <View style={styles.container}>
      <View style={styles.summaryRow}>
        <Text style={styles.averageText}>{ratingSummary?.average?.toFixed(1) || "0.0"}</Text>
        <Text style={styles.starText}>{toStars(ratingSummary?.average || 0)}</Text>
        <Text style={styles.totalText}>({total} ratings)</Text>
      </View>

      {stars.map((star) => {
        const count = byStar[star] || 0;
        const ratio = total > 0 ? count / total : 0;
        return (
          <View key={star} style={styles.barRow}>
            <Text style={styles.barLabel}>{star}★</Text>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${ratio * 100}%` }]} />
            </View>
            <Text style={styles.barCount}>{count}</Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 14,
    gap: 8,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  averageText: {
    fontWeight: "800",
    fontSize: 26,
    color: "#0f172a",
  },
  starText: {
    color: "#f59e0b",
    fontSize: 14,
    fontWeight: "700",
  },
  totalText: {
    color: "#64748b",
    fontSize: 12,
    fontWeight: "500",
  },
  barRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  barLabel: {
    width: 22,
    color: "#334155",
    fontWeight: "600",
    fontSize: 12,
  },
  barTrack: {
    flex: 1,
    height: 8,
    borderRadius: 99,
    backgroundColor: "#e2e8f0",
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 99,
    backgroundColor: "#0f766e",
  },
  barCount: {
    minWidth: 18,
    textAlign: "right",
    color: "#334155",
    fontSize: 12,
    fontWeight: "600",
  },
});
