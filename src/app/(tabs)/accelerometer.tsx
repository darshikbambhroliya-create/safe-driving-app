import { useAccelerometer } from "@/hooks/use-Accelerometer";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const AccelerometerCard = () => {
  const acc = useAccelerometer();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <MaterialCommunityIcons
            name="motion-sensor"
            size={32}
            color="#60a5fa"
          />
          <Text style={styles.title}>Accelerometer</Text>
        </View>

        <Text style={styles.value}>X: {acc.x.toFixed(2)}</Text>
        <Text style={styles.value}>Y: {acc.y.toFixed(2)}</Text>
        <Text style={styles.value}>Z: {acc.z.toFixed(2)}</Text>

        <MaterialCommunityIcons
          name={
            Math.abs(acc.x) > 1 || Math.abs(acc.y) > 1
              ? "phone-rotate-landscape"
              : "cellphone"
          }
          size={70}
          color="#60a5fa"
          style={styles.icon}
        />
      </View>
    </SafeAreaView>
  );
};

export default AccelerometerCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 16,
  },

  card: {
    backgroundColor: "#0f172a",
    borderRadius: 20,
    padding: 18,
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

  icon: {
    alignSelf: "center",
    marginTop: 15,
  },
});
