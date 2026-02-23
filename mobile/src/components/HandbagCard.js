import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { toCurrency, toPercent } from "../utils/formatters";

const GenderTag = ({ gender }) =>
  gender ? (
    <View style={[styles.genderTag, styles.femaleTag]}>
      <MaterialCommunityIcons name="gender-female" size={14} color="#be185d" />
      <Text style={[styles.genderText, styles.femaleText]}>Female</Text>
    </View>
  ) : (
    <View style={[styles.genderTag, styles.maleTag]}>
      <MaterialCommunityIcons name="gender-male" size={14} color="#1d4ed8" />
      <Text style={[styles.genderText, styles.maleText]}>Male</Text>
    </View>
  );

export const HandbagCard = ({
  item,
  isFavorite,
  isUpdatingFavorite,
  onPress,
  onToggleFavorite,
}) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
  >
    <Image source={{ uri: item.uri }} resizeMode="cover" style={styles.image} />
    <View style={styles.content}>
      <View style={styles.topRow}>
        <Text style={styles.brand}>{item.brand}</Text>
        <View style={styles.discountTag}>
          <Text style={styles.discountText}>{toPercent(item.percentOff)} OFF</Text>
        </View>
      </View>

      <Text numberOfLines={2} style={styles.name}>
        {item.handbagName}
      </Text>

      <View style={styles.metaRow}>
        <Text style={styles.metaText}>{item.category}</Text>
        <Text style={styles.metaText}>|</Text>
        <Text style={styles.metaText}>{item.color?.join(", ") || "N/A"}</Text>
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.priceGroup}>
          <Text style={styles.price}>{toCurrency(item.cost)}</Text>
          <GenderTag gender={item.gender} />
        </View>
        <Pressable
          onPress={(event) => {
            event.stopPropagation?.();
            onToggleFavorite?.();
          }}
          disabled={isUpdatingFavorite}
          style={({ pressed }) => [
            styles.favoriteButton,
            isFavorite && styles.favoriteButtonActive,
            pressed && styles.favoriteButtonPressed,
          ]}
        >
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={18}
            color={isFavorite ? "#ef4444" : "#0f172a"}
          />
        </Pressable>
      </View>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    elevation: 2,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },
  cardPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.995 }],
  },
  image: {
    width: "100%",
    height: 180,
    backgroundColor: "#f8fafc",
  },
  content: {
    padding: 14,
    gap: 10,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  brand: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0f766e",
  },
  discountTag: {
    backgroundColor: "#ffedd5",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  discountText: {
    color: "#c2410c",
    fontWeight: "700",
    fontSize: 11,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    color: "#64748b",
    fontSize: 12,
    fontWeight: "500",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  priceGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  price: {
    color: "#111827",
    fontSize: 18,
    fontWeight: "800",
  },
  favoriteButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  favoriteButtonActive: {
    backgroundColor: "#fef2f2",
    borderColor: "#fecaca",
  },
  favoriteButtonPressed: {
    opacity: 0.8,
  },
  genderTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  femaleTag: {
    backgroundColor: "#fce7f3",
  },
  femaleText: {
    color: "#be185d",
  },
  maleTag: {
    backgroundColor: "#dbeafe",
  },
  maleText: {
    color: "#1d4ed8",
  },
  genderText: {
    fontSize: 11,
    fontWeight: "700",
  },
});
