import { useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  RefreshControl,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { HandbagCard } from "../components/HandbagCard";
import { ScreenShell } from "../components/ScreenShell";
import { UserSwitcher } from "../components/UserSwitcher";
import { useAppContext } from "../context/AppContext";

export const FavoritesScreen = ({ navigation }) => {
  const {
    userId,
    updateUserId,
    favorites,
    favoriteIds,
    updatingIds,
    favoritesLoading,
    removeFromFavorites,
    clearFavorites,
    refreshFavorites,
  } = useAppContext();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) {
      return favorites;
    }
    return favorites.filter((item) =>
      item.handbagName.toLowerCase().includes(keyword),
    );
  }, [favorites, search]);

  const handleClearAll = () => {
    if (favorites.length === 0) {
      return;
    }

    Alert.alert("Clear all favorites", "Delete all handbags from this user?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete all",
        style: "destructive",
        onPress: () => {
          clearFavorites().catch(() => {
            Alert.alert("Action failed", "Could not clear favorites.");
          });
        },
      },
    ]);
  };

  return (
    <ScreenShell
      title="Favorites"
      subtitle={`${filtered.length} items for ${userId}`}
      rightAction={<UserSwitcher userId={userId} onChange={updateUserId} />}
    >
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={favoritesLoading}
            onRefresh={() => refreshFavorites({ useCacheFirst: false })}
            tintColor="#0f766e"
          />
        }
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <View style={styles.searchWrap}>
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Search in favorite list..."
                placeholderTextColor="#94a3b8"
                style={styles.searchInput}
              />
            </View>
            <Pressable
              onPress={handleClearAll}
              style={({ pressed }) => [
                styles.clearButton,
                pressed && styles.clearButtonPressed,
              ]}
            >
              <Text style={styles.clearButtonText}>Delete All</Text>
            </Pressable>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No favorites yet</Text>
            <Text style={styles.emptyText}>
              Add handbags from Home or Detail screen.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <HandbagCard
            item={item}
            isFavorite={favoriteIds.has(String(item.id))}
            isUpdatingFavorite={Boolean(updatingIds[String(item.id)])}
            onPress={() => navigation.navigate("Detail", { handbagId: item.id })}
            onToggleFavorite={() => removeFromFavorites(item.id)}
          />
        )}
      />
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 20,
  },
  headerBlock: {
    marginBottom: 12,
    gap: 10,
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
  clearButton: {
    backgroundColor: "#991b1b",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
  clearButtonPressed: {
    opacity: 0.82,
  },
  clearButtonText: {
    color: "#fee2e2",
    fontWeight: "800",
  },
  emptyState: {
    marginTop: 30,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: "#fff",
    padding: 20,
    gap: 5,
    alignItems: "center",
  },
  emptyTitle: {
    color: "#0f172a",
    fontWeight: "800",
    fontSize: 16,
  },
  emptyText: {
    color: "#64748b",
    textAlign: "center",
    fontSize: 13,
  },
});
