import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function StatsScreen() {
  const router = useRouter();

  // Later you will load these from AsyncStorage
  const stats = {
    gamesPlayed: 0,
    gamesWon: 0,
    bestMoves: null,
    averageMoves: null,
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.backButton}>← Back</Text>
      </Pressable>

      <Text style={styles.title}>Stats</Text>

      <View style={styles.statBox}>
        <Text style={styles.statLabel}>Games Played</Text>
        <Text style={styles.statValue}>{stats.gamesPlayed}</Text>
      </View>

      <View style={styles.statBox}>
        <Text style={styles.statLabel}>Games Won</Text>
        <Text style={styles.statValue}>{stats.gamesWon}</Text>
      </View>

      <View style={styles.statBox}>
        <Text style={styles.statLabel}>Best Moves</Text>
        <Text style={styles.statValue}>
          {stats.bestMoves ?? "—"}
        </Text>
      </View>

      <View style={styles.statBox}>
        <Text style={styles.statLabel}>Average Moves</Text>
        <Text style={styles.statValue}>
          {stats.averageMoves ?? "—"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b1726",
    padding: 24,
  },
  backButton: {
    color: "#93c5fd",
    fontSize: 16,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    color: "white",
    fontWeight: "700",
    marginBottom: 24,
  },
  statBox: {
    backgroundColor: "#1e293b",
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  statLabel: {
    color: "#cbd5f5",
    fontSize: 16,
  },
  statValue: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
    marginTop: 4,
  },
});
