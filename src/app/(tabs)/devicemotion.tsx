import { useDeviceMotion } from "@/hooks/use-deviecemotion";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const DeviceMotionCard = () => {
  const motion = useDeviceMotion();

  const magnitude = Math.sqrt(
    (motion?.x ?? 0) ** 2 + (motion?.y ?? 0) ** 2 + (motion?.z ?? 0) ** 2
  );

  const isMoving = magnitude > 1;

  return (
    <SafeAreaView>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <MaterialCommunityIcons
            name="screen-rotation"
            size={32}
            color="#fb923c"
          />
          <Text style={styles.title}>Device Motion</Text>
        </View>

        <Text style={styles.value}>X: {motion?.x?.toFixed(2) ?? "0.00"}</Text>
        <Text style={styles.value}>Y: {motion?.y?.toFixed(2) ?? "0.00"}</Text>
        <Text style={styles.value}>Z: {motion?.z?.toFixed(2) ?? "0.00"}</Text>

        <Text style={styles.value}>Movement: {magnitude.toFixed(2)}</Text>

        <MaterialCommunityIcons
          name={isMoving ? "phone-rotate-landscape" : "cellphone"}
          size={70}
          color="#fb923c"
          style={styles.icon}
        />
      </View>
    </SafeAreaView>
  );
};

export default DeviceMotionCard;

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

  icon: {
    alignSelf: "center",
    marginTop: 15,
  },
});
