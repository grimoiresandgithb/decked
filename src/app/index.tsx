import { View, Text, StyleSheet, Pressable } from "react-native";
import { Link } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.title}>Calm Solitaire</Text>
        <Text style={styles.subtitle}>
          A quiet place to unwind — no ads, no noise.
        </Text>
      </View>

      {/* Main Actions */}
      <View style={styles.actions}>
        <Link href="/game" asChild>
          <Pressable style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Start Game</Text>
          </Pressable>
        </Link>

        <Link href="/settings/index" asChild>
          <Pressable style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Settings</Text>
          </Pressable>
        </Link>

        <Link href="/stats/index" asChild>
          <Pressable style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Stats</Text>
          </Pressable>
        </Link>
      </View>

      {/* Footer */}
      <Text style={styles.footerText}>Made with care for a calmer mind.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 80,
    backgroundColor: "#0b1726",
  },

  hero: {
    alignItems: "center",
    marginBottom: 60,
  },

  title: {
    fontSize: 40,
    fontWeight: "800",
    color: "white",
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    color: "#cbd5f5",
    textAlign: "center",
    maxWidth: 260,
  },

  actions: {
    alignItems: "center",
    gap: 16,
  },

  primaryButton: {
    backgroundColor: "#3b82f6",
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 999,
    width: "80%",
    alignItems: "center",
  },

  primaryButtonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },

  secondaryButton: {
    backgroundColor: "#1e293b",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999,
    width: "80%",
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "#cbd5f5",
    fontSize: 16,
    fontWeight: "600",
  },

  footerText: {
    marginTop: 60,
    textAlign: "center",
    color: "#64748b",
    fontSize: 14,
  },
});
