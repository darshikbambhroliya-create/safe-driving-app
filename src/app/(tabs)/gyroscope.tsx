import { useGyroScope } from "@/hooks/use-gyroscope";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const GyroscopeCard = () => {
  const gyro = useGyroScope();

  const rotationSpeed = Math.sqrt(
    gyro.x * gyro.x + gyro.y * gyro.y + gyro.z * gyro.z
  );

  const isTurning = rotationSpeed > 2;

  return (
    <SafeAreaView>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <MaterialCommunityIcons
            name="rotate-orbit"
            size={32}
            color="#a78bfa"
          />
          <Text style={styles.title}>Gyroscope</Text>
        </View>

        <Text style={styles.value}>X: {gyro.x.toFixed(2)}</Text>
        <Text style={styles.value}>Y: {gyro.y.toFixed(2)}</Text>
        <Text style={styles.value}>Z: {gyro.z.toFixed(2)}</Text>

        <Text style={styles.value}>Rotation: {rotationSpeed.toFixed(2)}</Text>

        <Text
          style={[
            styles.status,
            {
              color: isTurning ? "#ef4444" : "#22c55e",
            },
          ]}>
          {isTurning ? "Sharp Turn Detected" : "Normal Driving"}
        </Text>

        <MaterialCommunityIcons
          name={isTurning ? "steering" : "rotate-orbit"}
          size={70}
          color="#a78bfa"
          style={styles.icon}
        />
      </View>
    </SafeAreaView>
  );
};

export default GyroscopeCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0f172a",
    borderRadius: 20,
    padding: 18,
    margin: 10,
    borderWidth: 1,
    borderColor: "#1e293b",
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#f8fafc",
  },

  value: {
    fontSize: 16,
    marginBottom: 4,
    color: "#cbd5e1",
  },

  status: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },

  icon: {
    alignSelf: "center",
    marginTop: 15,
  },
});
