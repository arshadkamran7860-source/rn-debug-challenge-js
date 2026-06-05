import React from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import CustomerListScreen from "./src/screens/CustomerListScreen";
import CustomerDetailScreen from "./src/screens/CustomerDetailScreen";
import FavoritesScreen from "./src/screens/FavoritesScreen";
import RecentlyViewedScreen from "./src/screens/RecentlyViewedScreen";
import DeviceInfoScreen from "./src/screens/DeviceInfoScreen";
import { FavoritesProvider } from "./src/context/FavoritesContext";

const Stack = createNativeStackNavigator();

const linking = {
  prefixes: ["rnchallenge://"],
  config: {
    screens: {
      CustomerDetail: "customer/:userId",
    },
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <FavoritesProvider>
        <NavigationContainer linking={linking} theme={DefaultTheme}>
          <Stack.Navigator initialRouteName="CustomerList">
            <Stack.Screen
              name="CustomerList"
              component={CustomerListScreen}
              options={{ title: "Customers" }}
            />
            <Stack.Screen
              name="CustomerDetail"
              component={CustomerDetailScreen}
              options={{ title: "Customer Detail" }}
            />
            <Stack.Screen name="Favorites" component={FavoritesScreen} />
            <Stack.Screen
              name="RecentlyViewed"
              component={RecentlyViewedScreen}
              options={{ title: "Recently Viewed" }}
            />
            <Stack.Screen
              name="DeviceInfo"
              component={DeviceInfoScreen}
              options={{ title: "Device Info" }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </FavoritesProvider>
    </SafeAreaProvider>
  );
}
