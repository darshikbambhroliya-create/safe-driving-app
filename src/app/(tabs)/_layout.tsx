import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarStyle: {
          backgroundColor: "#0f172a",
          borderTopColor: "#1e293b",
        },

        tabBarActiveTintColor: "#22c55e",
        tabBarInactiveTintColor: "#94a3b8",

        sceneStyle: {
          backgroundColor: "#020617", // screen background
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="home" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="accelerometer"
        options={{
          title: "Accel",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="motion-sensor"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="gyroscope"
        options={{
          title: "Gyro",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="rotate-orbit"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="devicemotion"
        options={{
          title: "Motion",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="screen-rotation"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="megnetometer"
        options={{
          title: "Compass",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="compass" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
