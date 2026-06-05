import { useAccelerometer } from "@/hooks/use-Accelerometer";
import { useDeviceMotion } from "@/hooks/use-deviecemotion";
import { useGyroScope } from "@/hooks/use-gyroscope";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type DriveSession = {
  date: string;
  duration: number;
  score: number;
  rating: string;
  ratingColor: string;
  totalEvents: number;
  penalty: number;
};

type EventCounts = {
  "Harsh Braking": number;
  "Harsh Acceleration": number;
  "Sharp Turn": number;
  "Aggressive Steering": number;
  "Excessive Device Movement": number;
  "Phone Handling": number;
};

const EMPTY_EVENTS: EventCounts = {
  "Harsh Braking": 0,
  "Harsh Acceleration": 0,
  "Sharp Turn": 0,
  "Aggressive Steering": 0,
  "Excessive Device Movement": 0,
  "Phone Handling": 0,
};

function getRating(score: number): { label: string; color: string } {
  if (score >= 90) return { label: "Excellent", color: "#22c55e" };
  if (score >= 75) return { label: "Good", color: "#84cc16" };
  if (score >= 60) return { label: "Average", color: "#f59e0b" };
  if (score >= 40) return { label: "Poor", color: "#f97316" };
  return { label: "Dangerous", color: "#ef4444" };
}

function getScoreColor(score: number): string {
  if (score >= 75) return "#22c55e";
  if (score >= 60) return "#f59e0b";
  if (score >= 40) return "#f97316";
  return "#ef4444";
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

// Animated pulsing dot for driving status
function PulsingDot({ active }: { active: boolean }) {
  const anim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (active) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1.6,
            duration: 700,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 1,
            duration: 700,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      anim.stopAnimation();
      anim.setValue(1);
    }
  }, [active]);

  return (
    <Animated.View
      style={[
        styles.dot,
        { transform: [{ scale: anim }] },
        active ? styles.dotActive : styles.dotStopped,
      ]}
    />
  );
}

// Score ring drawn with View borders (no SVG dependency)
function ScoreRing({ score }: { score: number }) {
  const { label, color } = getRating(score);
  const ringColor = getScoreColor(score);

  return (
    <View style={styles.ringWrap}>
      <View style={[styles.ringOuter, { borderColor: ringColor }]}>
        <View style={styles.ringInner}>
          <Text style={[styles.ringScore, { color: ringColor }]}>{score}</Text>
          <Text style={styles.ringLabel}>{label}</Text>
        </View>
      </View>
    </View>
  );
}

export default function Index() {
  const [score, setScore] = useState(100);
  const [isDriving, setDriving] = useState(false);
  const [events, setEvents] = useState<EventCounts>({ ...EMPTY_EVENTS });
  const [history, setHistory] = useState<DriveSession[]>([]);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [penalty, setPenalty] = useState(0);

  const acc = useAccelerometer();
  const gyro = useGyroScope();
  const motion = useDeviceMotion();
  const lastEventTime = useRef(0);
  const scoreRef = useRef(score);
  scoreRef.current = score;

  // Live duration timer
  useEffect(() => {
    if (!isDriving || !startTime) return;
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [isDriving, startTime]);

  const addEvent = (type: keyof EventCounts, pts: number) => {
    const now = Date.now();
    if (now - lastEventTime.current < 2000) return;
    lastEventTime.current = now;
    setEvents((prev) => ({ ...prev, [type]: prev[type] + 1 }));
    setPenalty((prev) => prev + pts);
    setScore((prev) => Math.max(0, prev - pts));
  };

  const startDrive = () => {
    setScore(100);
    setPenalty(0);
    setEvents({ ...EMPTY_EVENTS });
    setElapsed(0);
    setDriving(true);
    setStartTime(Date.now());
  };

  const endDrive = () => {
    const duration = startTime
      ? Math.floor((Date.now() - startTime) / 1000)
      : 0;
    const { label, color } = getRating(scoreRef.current);
    const totalEvents = Object.values(events).reduce((a, b) => a + b, 0);
    setHistory((prev) => [
      {
        date: new Date().toLocaleString(),
        duration,
        score: scoreRef.current,
        rating: label,
        ratingColor: color,
        totalEvents,
        penalty,
      },
      ...prev,
    ]);
    setDriving(false);
    setStartTime(null);
  };

  // Auto-end if score hits 0
  useEffect(() => {
    if (score <= 0 && isDriving) endDrive();
  }, [score]);

  // Sensor detection
  useEffect(() => {
    if (!isDriving) return;
    if (acc.y < -2.5) addEvent("Harsh Braking", 5);
    if (acc.y > 2.5) addEvent("Harsh Acceleration", 5);
    if (Math.abs(gyro.z) > 2) addEvent("Sharp Turn", 3);
    if (Math.abs(gyro.x) > 3 || Math.abs(gyro.y) > 3)
      addEvent("Aggressive Steering", 4);
    const movement = Math.sqrt(
      motion.x * motion.x + motion.y * motion.y + motion.z * motion.z
    );
    if (movement > 8) addEvent("Phone Handling", 10);
    else if (movement > 4) addEvent("Excessive Device Movement", 7);
  }, [acc, gyro, motion, isDriving]);

  const totalEvents = Object.values(events).reduce((a, b) => a + b, 0);

  const eventRows: { key: keyof EventCounts; label: string }[] = [
    { key: "Harsh Braking", label: "Harsh braking" },
    { key: "Harsh Acceleration", label: "Harsh accel." },
    { key: "Sharp Turn", label: "Sharp turn" },
    { key: "Aggressive Steering", label: "Agg. steering" },
    { key: "Excessive Device Movement", label: "Device movement" },
    { key: "Phone Handling", label: "Phone handling" },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Score card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Driving score</Text>
          <ScoreRing score={score} />

          <View style={styles.statusRow}>
            <PulsingDot active={isDriving} />
            <Text style={styles.statusText}>
              {isDriving ? "Driving" : "Stopped"}
            </Text>
          </View>

          <View style={styles.metaGrid}>
            <View style={styles.metaCell}>
              <Text style={styles.metaVal}>{formatDuration(elapsed)}</Text>
              <Text style={styles.metaKey}>Duration</Text>
            </View>
            <View style={styles.metaCell}>
              <Text style={styles.metaVal}>{totalEvents}</Text>
              <Text style={styles.metaKey}>Events</Text>
            </View>
            <View style={styles.metaCell}>
              <Text style={styles.metaVal}>{penalty}</Text>
              <Text style={styles.metaKey}>Penalty pts</Text>
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.btn,
              isDriving ? styles.btnStop : styles.btnStart,
              pressed && styles.btnPressed,
            ]}
            onPress={isDriving ? endDrive : startDrive}>
            <Text style={styles.btnText}>
              {isDriving ? "End drive" : "Start drive"}
            </Text>
          </Pressable>
        </View>

        {/* Event breakdown */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Event breakdown</Text>
          <View style={styles.eventGrid}>
            {eventRows.map(({ key, label }) => {
              const count = events[key];
              return (
                <View key={key} style={styles.eventRow}>
                  <Text style={styles.eventName}>{label}</Text>
                  <Text
                    style={[
                      styles.eventCount,
                      count > 0 && styles.eventCountNonzero,
                    ]}>
                    {count}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Drive history */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Drive history</Text>
          {history.length === 0 ? (
            <Text style={styles.historyEmpty}>No drives yet</Text>
          ) : (
            history.map((drive, i) => (
              <View key={i} style={styles.historyCard}>
                <View style={styles.historyHeader}>
                  <Text style={styles.historyDate}>{drive.date}</Text>
                  <Text
                    style={[
                      styles.historyRating,
                      { color: drive.ratingColor },
                    ]}>
                    {drive.rating}
                  </Text>
                </View>
                <View style={styles.historyMeta}>
                  <Text style={styles.historyItem}>
                    Score <Text style={styles.historyVal}>{drive.score}</Text>
                  </Text>
                  <Text style={styles.historyItem}>
                    Duration{" "}
                    <Text style={styles.historyVal}>
                      {formatDuration(drive.duration)}
                    </Text>
                  </Text>
                  <Text style={styles.historyItem}>
                    Events{" "}
                    <Text style={styles.historyVal}>{drive.totalEvents}</Text>
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  scroll: {
    padding: 16,
    gap: 16,
    paddingBottom: 32,
  },

  // Cards
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 16,
    padding: 20,
    borderWidth: 0.5,
    borderColor: "rgba(148,163,184,0.15)",
  },
  cardTitle: {
    fontSize: 11,
    fontWeight: "500",
    color: "#64748b",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 18,
  },

  // Score ring
  ringWrap: {
    alignItems: "center",
    marginBottom: 16,
  },
  ringOuter: {
    width: 148,
    height: 148,
    borderRadius: 74,
    borderWidth: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  ringInner: {
    alignItems: "center",
  },
  ringScore: {
    fontSize: 44,
    fontWeight: "600",
    lineHeight: 48,
  },
  ringLabel: {
    fontSize: 13,
    color: "#94a3b8",
    marginTop: 2,
  },

  // Status
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    backgroundColor: "#22c55e",
  },
  dotStopped: {
    backgroundColor: "#475569",
  },
  statusText: {
    fontSize: 14,
    color: "#94a3b8",
  },

  // Meta grid
  metaGrid: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  metaCell: {
    flex: 1,
    backgroundColor: "#0f172a",
    borderRadius: 10,
    padding: 12,
    alignItems: "center",
  },
  metaVal: {
    fontSize: 18,
    fontWeight: "500",
    color: "#f1f5f9",
  },
  metaKey: {
    fontSize: 10,
    color: "#475569",
    marginTop: 2,
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },

  // Button
  btn: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  btnStart: {
    backgroundColor: "#22c55e",
  },
  btnStop: {
    backgroundColor: "#ef4444",
  },
  btnPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },
  btnText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: 0.2,
  },

  // Event breakdown
  eventGrid: {
    gap: 8,
  },
  eventRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0f172a",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  eventName: {
    fontSize: 13,
    color: "#94a3b8",
  },
  eventCount: {
    fontSize: 14,
    fontWeight: "500",
    color: "#475569",
  },
  eventCountNonzero: {
    color: "#ef4444",
  },

  // History
  historyEmpty: {
    fontSize: 14,
    color: "#475569",
    textAlign: "center",
    paddingVertical: 16,
  },
  historyCard: {
    borderWidth: 0.5,
    borderColor: "rgba(148,163,184,0.15)",
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    backgroundColor: "#0f172a",
  },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 8,
  },
  historyDate: {
    fontSize: 12,
    color: "#475569",
  },
  historyRating: {
    fontSize: 13,
    fontWeight: "500",
  },
  historyMeta: {
    flexDirection: "row",
    gap: 16,
  },
  historyItem: {
    fontSize: 13,
    color: "#64748b",
  },
  historyVal: {
    color: "#cbd5e1",
    fontWeight: "500",
  },
});
