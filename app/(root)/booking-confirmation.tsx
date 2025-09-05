import { StyleSheet } from "react-native";
import { router } from "expo-router";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { IconSymbol } from "@/components/ui/IconSymbol";

export default function BookingConfirmationScreen() {
  return (
    <ThemedView style={styles.container}>
      <IconSymbol name="calendar.fill" size={64} color={Colors.light.tint} />
      <ThemedText type="title" style={styles.title}>
        Booking Confirmed!
      </ThemedText>
      <ThemedText style={styles.description}>
        Your service booking has been confirmed. We'll contact you shortly with
        more details.
      </ThemedText>
      <ThemedView
        style={styles.button}
        onTouchEnd={() => router.push("/(tabs)")}
      >
        <ThemedText style={styles.buttonText}>Back to Home</ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    marginTop: 24,
    textAlign: "center",
  },
  description: {
    marginTop: 12,
    textAlign: "center",
    opacity: 0.7,
  },
  button: {
    marginTop: 32,
    backgroundColor: Colors.light.tint,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
