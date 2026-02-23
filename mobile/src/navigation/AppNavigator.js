import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { DetailScreen } from "../screens/DetailScreen";
import { FavoritesScreen } from "../screens/FavoritesScreen";
import { HomeScreen } from "../screens/HomeScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const stackScreenOptions = {
  headerShown: false,
  animation: "slide_from_right",
};

const HomeStack = () => (
  <Stack.Navigator screenOptions={stackScreenOptions}>
    <Stack.Screen name="HomeMain" component={HomeScreen} />
    <Stack.Screen name="Detail" component={DetailScreen} />
  </Stack.Navigator>
);

const FavoritesStack = () => (
  <Stack.Navigator screenOptions={stackScreenOptions}>
    <Stack.Screen name="FavoritesMain" component={FavoritesScreen} />
    <Stack.Screen name="Detail" component={DetailScreen} />
  </Stack.Navigator>
);

export const AppNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarStyle: {
        backgroundColor: "#ffffff",
        borderTopColor: "#e2e8f0",
        height: 64,
        paddingTop: 8,
        paddingBottom: 8,
      },
      tabBarActiveTintColor: "#0f766e",
      tabBarInactiveTintColor: "#64748b",
      tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: "700",
      },
      tabBarIcon: ({ color, size }) => {
        const iconName =
          route.name === "HomeTab" ? "storefront-outline" : "heart-outline";
        return <Ionicons name={iconName} size={size} color={color} />;
      },
    })}
  >
    <Tab.Screen
      name="HomeTab"
      component={HomeStack}
      options={{ title: "Home" }}
    />
    <Tab.Screen
      name="FavoritesTab"
      component={FavoritesStack}
      options={{ title: "Favorites" }}
    />
  </Tab.Navigator>
);
