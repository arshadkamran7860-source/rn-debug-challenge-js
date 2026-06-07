import React from "react";
import { StyleSheet, Text, StatusBar } from "react-native";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import CustomerListScreen from "./src/screens/CustomerList";
import CustomerDetailScreen from "./src/screens/CustomerDetail";
import FavoritesScreen from "./src/screens/Favorites";
import RecentlyViewedScreen from "./src/screens/RecentlyViewed";
import DeviceInfoScreen from "./src/screens/DeviceInfo";
import { FavoritesProvider } from "./src/context/FavoritesContext";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const styles = StyleSheet.create({
  tabIcon: {
    fontSize: 18,
  },
});

function DirectoryIcon({ color }) {
  return <Text style={[styles.tabIcon, { color }]}>👥</Text>;
}

function FavoritesIcon({ color }) {
  return <Text style={[styles.tabIcon, { color }]}>★</Text>;
}

function RecentIcon({ color }) {
  return <Text style={[styles.tabIcon, { color }]}>⏱</Text>;
}

function DeviceIcon({ color }) {
  return <Text style={[styles.tabIcon, { color }]}>📱</Text>;
}

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#6366f1",
        tabBarInactiveTintColor: "#64748b",
        tabBarStyle: {
          backgroundColor: "#ffffff",
          borderTopWidth: 1,
          borderColor: "#e2e8f0",
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          marginBottom: 4,
        },
        headerStyle: {
          backgroundColor: "#ffffff",
          shadowColor: "transparent",
          elevation: 0,
          borderBottomWidth: 1,
          borderColor: "#e2e8f0",
        },
        headerTitleStyle: {
          fontWeight: "700",
          color: "#0f172a",
          fontSize: 18,
        },
      }}
    >
      <Tab.Screen
        name="CustomerList"
        component={CustomerListScreen}
        options={{
          title: "Customers",
          tabBarLabel: "Directory",
          tabBarIcon: DirectoryIcon,
        }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          title: "Favorites",
          tabBarLabel: "Favorites",
          tabBarIcon: FavoritesIcon,
        }}
      />
      <Tab.Screen
        name="RecentlyViewed"
        component={RecentlyViewedScreen}
        options={{
          title: "Recently Viewed",
          tabBarLabel: "Recent",
          tabBarIcon: RecentIcon,
        }}
      />
      <Tab.Screen
        name="DeviceInfo"
        component={DeviceInfoScreen}
        options={{
          title: "Device Info",
          tabBarLabel: "Device",
          tabBarIcon: DeviceIcon,
        }}
      />
    </Tab.Navigator>
  );
}

const linking = {
  prefixes: ["rnchallenge://"],
  config: {
    screens: {
      Home: {
        screens: {
          CustomerList: "customers",
          Favorites: "favorites",
          RecentlyViewed: "recent",
          DeviceInfo: "device",
        },
      },
      CustomerDetail: "customer/:userId",
    },
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <FavoritesProvider>
        <NavigationContainer linking={linking} theme={DefaultTheme}>
          <Stack.Navigator>
            <Stack.Screen
              name="Home"
              component={TabNavigator}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="CustomerDetail"
              component={CustomerDetailScreen}
              options={{
                title: "Customer Details",
                headerBackTitleVisible: false,
                headerStyle: {
                  backgroundColor: "#ffffff",
                },
                headerTitleStyle: {
                  fontWeight: "700",
                  color: "#0f172a",
                },
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </FavoritesProvider>
    </SafeAreaProvider>
  );
}

