import { StyleSheet } from "react-native";
import { Link, router } from "expo-router";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";

export default function ProfileScreen() {
  const colorScheme = useColorScheme() ?? "light";

  // TODO: Replace with actual auth state
  const isLoggedIn = false;

  const handleSignOut = () => {
    // TODO: Implement sign out logic
    console.log("Signing out...");
  };

  if (!isLoggedIn) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.title}>
          Welcome
        </ThemedText>
        <ThemedText style={styles.description}>
          Sign in to manage your bookings and view your profile
        </ThemedText>
        <Link href="../(auth)/login" asChild>
          <ThemedView style={styles.button}>
            <ThemedText style={styles.buttonText}>Sign In</ThemedText>
          </ThemedView>
        </Link>
        <Link href="../(auth)/register" asChild>
          <ThemedView style={[styles.button, styles.secondaryButton]}>
            <ThemedText style={styles.secondaryButtonText}>
              Create Account
            </ThemedText>
          </ThemedView>
        </Link>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <IconSymbol
          size={64}
          name="person.fill"
          color={Colors[colorScheme].tint}
        />
        <ThemedText type="title" style={styles.userName}>
          John Doe
        </ThemedText>
        <ThemedText style={styles.userEmail}>john.doe@example.com</ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <Link href="../(root)/edit-profile" asChild>
          <ThemedView style={styles.menuItem}>
            <ThemedText>Edit Profile</ThemedText>
            <IconSymbol
              name="chevron.right"
              size={24}
              color={Colors[colorScheme].icon}
            />
          </ThemedView>
        </Link>
        <Link href="../(root)/saved-addresses" asChild>
          <ThemedView style={styles.menuItem}>
            <ThemedText>Saved Addresses</ThemedText>
            <IconSymbol
              name="chevron.right"
              size={24}
              color={Colors[colorScheme].icon}
            />
          </ThemedView>
        </Link>
        <Link href="../(root)/settings" asChild>
          <ThemedView style={styles.menuItem}>
            <ThemedText>Settings</ThemedText>
            <IconSymbol
              name="chevron.right"
              size={24}
              color={Colors[colorScheme].icon}
            />
          </ThemedView>
        </Link>
      </ThemedView>

      <ThemedView style={styles.button} onTouchEnd={handleSignOut}>
        <ThemedText style={styles.buttonText}>Sign Out</ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    marginBottom: 8,
  },
  description: {
    marginBottom: 24,
    opacity: 0.7,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  userName: {
    marginTop: 12,
  },
  userEmail: {
    opacity: 0.7,
  },
  section: {
    marginBottom: 24,
    gap: 8,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2.22,
    elevation: 3,
  },
  button: {
    backgroundColor: Colors.light.tint,
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: Colors.light.tint,
  },
  secondaryButtonText: {
    color: Colors.light.tint,
    fontWeight: "600",
  },
});
