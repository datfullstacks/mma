import { ScrollView, Pressable, StyleSheet, Text, View } from "react-native";

export const BrandChips = ({ brands, selectedBrand, onSelect }) => (
  <View style={styles.container}>
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.inner}>
        {["All", ...brands].map((brand) => {
          const active = brand === selectedBrand;
          return (
            <Pressable
              key={brand}
              onPress={() => onSelect(brand)}
              style={({ pressed }) => [
                styles.chip,
                active && styles.chipActive,
                pressed && styles.chipPressed,
              ]}
            >
              <Text style={[styles.label, active && styles.labelActive]}>{brand}</Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  inner: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 2,
  },
  chip: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: "#fff",
  },
  chipActive: {
    backgroundColor: "#0f766e",
    borderColor: "#0f766e",
  },
  chipPressed: {
    opacity: 0.85,
  },
  label: {
    color: "#334155",
    fontWeight: "600",
    fontSize: 13,
  },
  labelActive: {
    color: "#f8fafc",
  },
});
