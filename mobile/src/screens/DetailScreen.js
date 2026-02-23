import { Ionicons } from "@expo/vector-icons";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { fetchHandbagById } from "../api/handbagApi";
import { RatingBreakdown } from "../components/RatingBreakdown";
import { ScreenShell } from "../components/ScreenShell";
import { useAppContext } from "../context/AppContext";
import { toCurrency, toPercent, toStars } from "../utils/formatters";

const detailRow = (label, value) => ({ label, value });

export const DetailScreen = ({ route }) => {
  const handbagId = String(route.params?.handbagId ?? "");
  const {
    favoriteIds,
    addToFavorites,
    removeFromFavorites,
    updatingIds,
    userId,
  } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [item, setItem] = useState(null);
  const [errorText, setErrorText] = useState("");
  const isFavorite = favoriteIds.has(handbagId);

  const loadDetail = useCallback(async () => {
    const result = await fetchHandbagById(handbagId);
    setItem(result);
    setErrorText("");
  }, [handbagId]);

  useEffect(() => {
    setLoading(true);
    loadDetail()
      .catch(() => {
        setErrorText("Failed to load detail.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [loadDetail]);

  const onToggleFavorite = useCallback(async () => {
    if (!item) {
      return;
    }
    try {
      if (isFavorite) {
        await removeFromFavorites(handbagId);
      } else {
        await addToFavorites(item);
      }
    } catch {
      Alert.alert("Action failed", "Could not update favorite list.");
    }
  }, [addToFavorites, handbagId, isFavorite, item, removeFromFavorites]);

  const rows = useMemo(() => {
    if (!item) {
      return [];
    }
    return [
      detailRow("Brand", item.brand),
      detailRow("Category", item.category),
      detailRow("Color", item.color?.join(", ") || "N/A"),
      detailRow("Cost", toCurrency(item.cost)),
      detailRow("Discount", `${toPercent(item.percentOff)} OFF`),
      detailRow("Gender", item.gender ? "Female" : "Male"),
      detailRow("User", userId),
    ];
  }, [item, userId]);

  return (
    <ScreenShell
      title="Handbag Detail"
      subtitle={item ? item.handbagName : "Loading detail..."}
      rightAction={null}
    >
      {loading ? (
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color="#0f766e" />
        </View>
      ) : !item ? (
        <View style={styles.centerState}>
          <Text style={styles.errorText}>{errorText || "No detail found."}</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.heroCard}>
            <Image source={{ uri: item.uri }} style={styles.heroImage} resizeMode="cover" />
            <View style={styles.heroBottom}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.brand}</Text>
              </View>
              <Text style={styles.heroName}>{item.handbagName}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.priceText}>{toCurrency(item.cost)}</Text>
                <Text style={styles.discountText}>{toPercent(item.percentOff)} OFF</Text>
              </View>
            </View>
          </View>

          <Pressable
            onPress={onToggleFavorite}
            disabled={Boolean(updatingIds[handbagId])}
            style={({ pressed }) => [
              styles.favoriteCta,
              isFavorite && styles.favoriteCtaActive,
              pressed && styles.favoritePressed,
            ]}
          >
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={20}
              color={isFavorite ? "#ef4444" : "#0f172a"}
            />
            <Text style={styles.favoriteLabel}>
              {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            </Text>
          </Pressable>

          <View style={styles.detailCard}>
            {rows.map((row) => (
              <View key={row.label} style={styles.detailRow}>
                <Text style={styles.detailLabel}>{row.label}</Text>
                <Text style={styles.detailValue}>{row.value}</Text>
              </View>
            ))}
          </View>

          <View style={styles.feedbackSection}>
            <Text style={styles.sectionTitle}>Ratings and Feedback</Text>
            <RatingBreakdown ratingSummary={item.ratingSummary} />

            <View style={styles.commentsWrap}>
              {(item.feedback || []).map((feedback, index) => (
                <View key={`${feedback.author}-${index}`} style={styles.commentItem}>
                  <View style={styles.commentHeader}>
                    <Text style={styles.commentAuthor}>{feedback.author}</Text>
                    <Text style={styles.commentStars}>{toStars(feedback.rating)}</Text>
                  </View>
                  <Text style={styles.commentText}>{feedback.comment}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      )}
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  centerState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    color: "#b91c1c",
    fontWeight: "600",
  },
  content: {
    padding: 14,
    paddingBottom: 24,
    gap: 12,
  },
  heroCard: {
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  heroImage: {
    width: "100%",
    height: 240,
    backgroundColor: "#f8fafc",
  },
  heroBottom: {
    padding: 14,
    gap: 8,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#ccfbf1",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    color: "#115e59",
    fontSize: 12,
    fontWeight: "700",
  },
  heroName: {
    fontSize: 18,
    color: "#0f172a",
    fontWeight: "800",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  priceText: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111827",
  },
  discountText: {
    backgroundColor: "#ffedd5",
    color: "#c2410c",
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 12,
    fontWeight: "700",
  },
  favoriteCta: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  favoriteCtaActive: {
    borderColor: "#fecaca",
    backgroundColor: "#fef2f2",
  },
  favoritePressed: {
    opacity: 0.82,
  },
  favoriteLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f172a",
  },
  detailCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 14,
    gap: 10,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  detailLabel: {
    color: "#64748b",
    fontWeight: "600",
  },
  detailValue: {
    color: "#111827",
    fontWeight: "700",
    maxWidth: "65%",
    textAlign: "right",
  },
  feedbackSection: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0f172a",
  },
  commentsWrap: {
    gap: 8,
  },
  commentItem: {
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 12,
    gap: 5,
  },
  commentHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  commentAuthor: {
    color: "#0f172a",
    fontWeight: "700",
    fontSize: 13,
  },
  commentStars: {
    color: "#f59e0b",
    fontWeight: "700",
    fontSize: 12,
  },
  commentText: {
    color: "#334155",
    fontSize: 13,
    lineHeight: 18,
  },
});
