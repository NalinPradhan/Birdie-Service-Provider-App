import { StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

export default function MaidServiceScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Maid Service</ThemedText>
      <ThemedText style={styles.description}>
        Find reliable domestic help for your home
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  description: {
    marginTop: 8,
    opacity: 0.7,
  },
});
