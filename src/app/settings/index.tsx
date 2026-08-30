import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function SettingsScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Pressable onPress={() => router.back()}>
                <Text style={styles.backButton}>← Back</Text>
            </Pressable>

            <Text style={styles.title}>Settings</Text>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Draw Mode</Text>

                <Pressable style={styles.optionButton}>
          <Text style={styles.optionText}>Draw 1 Card</Text>
        </Pressable>

        <Pressable style={styles.optionButton}>
          <Text style={styles.optionText}>Draw 3 Cards</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Theme</Text>

        <Pressable style={styles.optionButton}>
          <Text style={styles.optionText}>Calm Blue</Text>
        </Pressable>

        <Pressable style={styles.optionButton}>
          <Text style={styles.optionText}>Dark Mode</Text>
        </Pressable>
            </View>
        </View>
    )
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
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: "#cbd5f5",
    fontSize: 18,
    marginBottom: 12,
  },
  optionButton: {
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  optionText: {
    color: "white",
    fontSize: 16,
  },
});