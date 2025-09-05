import { StyleSheet, FlatList } from "react-native";
import { Link } from "expo-router";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";

interface Booking {
  id: string;
  service: "Home Shifting" | "Maid Service";
  date: string;
  time: string;
  status: "upcoming" | "completed";
  address: string;
}

const MOCK_BOOKINGS: Booking[] = [
  {
    id: "1",
    service: "Home Shifting",
    date: "2025-04-15",
    time: "09:00 AM",
    status: "upcoming",
    address: "123 Main St, City",
  },
  {
    id: "2",
    service: "Maid Service",
    date: "2025-04-12",
    time: "10:00 AM",
    status: "completed",
    address: "456 Park Ave, City",
  },
];

export default function BookingsScreen() {
  const colorScheme = useColorScheme() ?? "light";

  // TODO: Replace with actual auth state
  const isLoggedIn = false;

  if (!isLoggedIn) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.title}>
          Your Bookings
        </ThemedText>
        <ThemedText style={styles.description}>
          Sign in to view and manage your bookings
        </ThemedText>
        <Link href="../(auth)/login" asChild>
          <ThemedView style={styles.button}>
            <ThemedText style={styles.buttonText}>Sign In</ThemedText>
          </ThemedView>
        </Link>
      </ThemedView>
    );
  }

  const renderBookingItem = ({ item }: { item: Booking }) => (
    <Link href={`../booking/${item.id}`} asChild>
      <ThemedView style={styles.bookingCard}>
        <ThemedView style={styles.bookingHeader}>
          <IconSymbol
            size={24}
            name={
              item.service === "Home Shifting"
                ? "box.truck.fill"
                : "house.cleaning.fill"
            }
            color={Colors[colorScheme].tint}
          />
          <ThemedText style={styles.serviceType}>{item.service}</ThemedText>
        </ThemedView>

        <ThemedView style={styles.bookingDetails}>
          <ThemedText>Date: {item.date}</ThemedText>
          <ThemedText>Time: {item.time}</ThemedText>
          <ThemedText>Address: {item.address}</ThemedText>
        </ThemedView>

        <ThemedView
          style={[
            styles.statusBadge,
            {
              backgroundColor:
                item.status === "upcoming"
                  ? Colors[colorScheme].tint
                  : "#4CAF50",
            },
          ]}
        >
          <ThemedText style={styles.statusText}>
            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </Link>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Your Bookings
      </ThemedText>
      <FlatList
        data={MOCK_BOOKINGS}
        renderItem={renderBookingItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <ThemedView style={styles.emptyState}>
            <ThemedText>No bookings found</ThemedText>
          </ThemedView>
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    marginBottom: 16,
  },
  description: {
    marginBottom: 24,
    opacity: 0.7,
  },
  listContainer: {
    gap: 16,
  },
  bookingCard: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  bookingHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  serviceType: {
    marginLeft: 8,
    fontWeight: "600",
  },
  bookingDetails: {
    gap: 4,
  },
  statusBadge: {
    position: "absolute",
    top: 16,
    right: 16,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  statusText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  button: {
    backgroundColor: Colors.light.tint,
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
});
