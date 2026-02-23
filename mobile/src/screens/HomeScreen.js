import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { BrandChips } from "../components/BrandChips";
import { HandbagCard } from "../components/HandbagCard";
import { ScreenShell } from "../components/ScreenShell";
import { UserSwitcher } from "../components/UserSwitcher";
import { fetchBrands, fetchHandbags } from "../api/handbagApi";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { useAppContext } from "../context/AppContext";

export const HomeScreen = ({ navigation }) => {
  const {
    userId,
    updateUserId,
    favoriteIds,
    updatingIds,
    addToFavorites,
    removeFromFavorites,
  } = useAppContext();
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [search, setSearch] = useState("");
  const [handbags, setHandbags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorText, setErrorText] = useState("");
  const debouncedSearch = useDebouncedValue(search, 380);

  const loadBrands = useCallback(async () => {
    const data = await fetchBrands();
    setBrands(data);
  }, []);

  const loadHandbags = useCallback(async () => {
    const data = await fetchHandbags({
      brand: selectedBrand,
      search: debouncedSearch,
    });
    setHandbags(data);
    setErrorText("");
  }, [debouncedSearch, selectedBrand]);

  useEffect(() => {
    loadBrands().catch(() => {
      setBrands([]);
    });
  }, [loadBrands]);

  useEffect(() => {
    setLoading(true);
    loadHandbags()
      .catch(() => {
        setErrorText("Failed to load handbags. Check API URL and network.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [loadHandbags]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await Promise.all([loadBrands(), loadHandbags()]);
    } catch {
      Alert.alert("Refresh failed", "Could not reload data from server.");
    } finally {
      setRefreshing(false);
    }
  }, [loadBrands, loadHandbags]);

  const handleFavoriteToggle = useCallback(
    async (item) => {
      const handbagId = String(item.id);
      try {
        if (favoriteIds.has(handbagId)) {
          await removeFromFavorites(handbagId);
        } else {
          await addToFavorites(item);
        }
      } catch {
        Alert.alert("Action failed", "Could not update favorite list.");
      }
    },
    [addToFavorites, favoriteIds, removeFromFavorites],
  );

  const header = useMemo(
    () => (
      <View style={styles.listHeader}>
        <View style={styles.searchWrap}>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search handbag by name..."
            placeholderTextColor="#94a3b8"
            style={styles.searchInput}
          />
        </View>
        <BrandChips
          brands={brands}
          selectedBrand={selectedBrand}
          onSelect={setSelectedBrand}
        />
      </View>
    ),
    [brands, search, selectedBrand],
  );

  return (
    <ScreenShell
      title="Handbag Boutique"
      subtitle={`${handbags.length} items | sorted by cost desc`}
      rightAction={<UserSwitcher userId={userId} onChange={updateUserId} />}
    >
      {loading ? (
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color="#0f766e" />
          <Text style={styles.stateText}>Loading handbags...</Text>
        </View>
      ) : (
        <FlatList
          data={handbags}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={header}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No handbags found</Text>
              <Text style={styles.emptyText}>
                {errorText || "Try another brand or search keyword."}
              </Text>
            </View>
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#0f766e"
            />
          }
          renderItem={({ item }) => (
            <HandbagCard
              item={item}
              isFavorite={favoriteIds.has(String(item.id))}
              isUpdatingFavorite={Boolean(updatingIds[String(item.id)])}
              onPress={() => navigation.navigate("Detail", { handbagId: item.id })}
              onToggleFavorite={() => handleFavoriteToggle(item)}
            />
          )}
        />
      )}
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 18,
  },
  listHeader: {
    paddingTop: 14,
    paddingBottom: 12,
    gap: 8,
  },
  searchWrap: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 14,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
  },
  searchInput: {
    color: "#0f172a",
    height: 44,
    fontSize: 14,
  },
  centerState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  stateText: {
    color: "#475569",
    fontWeight: "600",
  },
  emptyState: {
    marginTop: 22,
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 18,
    alignItems: "center",
    gap: 4,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
  },
  emptyText: {
    fontSize: 13,
    color: "#64748b",
    textAlign: "center",
  },
});
