import { useMagnetometer } from "@/hooks/use-megnetometer";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MagnetometerCard = () => {
  const mag = useMagnetometer();

  const heading = ((Math.atan2(mag.y, mag.x) * 180) / Math.PI + 360) % 360;

  const direction =
    heading >= 337.5 || heading < 22.5
      ? "North"
      : heading < 67.5
      ? "North-East"
      : heading < 112.5
      ? "East"
      : heading < 157.5
      ? "South-East"
      : heading < 202.5
      ? "South"
      : heading < 247.5
      ? "South-West"
      : heading < 292.5
      ? "West"
      : "North-West";

  return (
    <SafeAreaView>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <MaterialCommunityIcons name="compass" size={32} color="#4ade80" />
          <Text style={styles.title}>Magnetometer</Text>
        </View>

        <Text style={styles.value}>X: {mag.x.toFixed(2)}</Text>
        <Text style={styles.value}>Y: {mag.y.toFixed(2)}</Text>
        <Text style={styles.value}>Z: {mag.z.toFixed(2)}</Text>

        <Text style={styles.headingText}>Heading: {heading.toFixed(0)}°</Text>

        <Text style={styles.direction}>{direction}</Text>

        <MaterialCommunityIcons
          name="compass"
          size={80}
          color="#4ade80"
          style={[
            styles.icon,
            {
              transform: [{ rotate: `${heading}deg` }],
            },
          ]}
        />
      </View>
    </SafeAreaView>
  );
};

export default MagnetometerCard;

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

  headingText: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 10,
    color: "#f8fafc",
  },

  direction: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 10,
    color: "#4ade80",
    fontWeight: "600",
  },

  icon: {
    alignSelf: "center",
  },
});
