import { Link } from "expo-router";
import { StyleSheet, ScrollView, Pressable } from "react-native";

import { IconSymbol } from "@/components/ui/IconSymbol";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? "light";

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <ThemedView style={styles.header}>
        <ThemedText type="title">Find Services</ThemedText>
        <ThemedText style={styles.subtitle}>
          What service do you need today?
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.servicesContainer}>
        <Link href="../(root)/home-shifting" asChild>
          <Pressable style={styles.serviceCard}>
            <IconSymbol
              size={48}
              name="box.truck.fill"
              color={Colors[colorScheme].tint}
            />
            <ThemedText type="subtitle" style={styles.serviceTitle}>
              Home Shifting
            </ThemedText>
            <ThemedText style={styles.serviceDescription}>
              Professional movers and packers
            </ThemedText>
          </Pressable>
        </Link>

        <Link href="../(root)/maid-service" asChild>
          <Pressable style={styles.serviceCard}>
            <IconSymbol
              size={48}
              name="house.cleaning.fill"
              color={Colors[colorScheme].tint}
            />
            <ThemedText type="subtitle" style={styles.serviceTitle}>
              Maid Service
            </ThemedText>
            <ThemedText style={styles.serviceDescription}>
              Reliable domestic help
            </ThemedText>
          </Pressable>
        </Link>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  subtitle: {
    marginTop: 8,
    opacity: 0.7,
  },
  servicesContainer: {
    gap: 16,
  },
  serviceCard: {
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  serviceTitle: {
    marginTop: 12,
  },
  serviceDescription: {
    marginTop: 4,
    opacity: 0.7,
  },
});
