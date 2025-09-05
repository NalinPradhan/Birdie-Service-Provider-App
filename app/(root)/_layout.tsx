import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="home-shifting"
        options={{
          title: "Home Shifting",
          headerLargeTitle: true,
        }}
      />
      <Stack.Screen
        name="maid-service"
        options={{
          title: "Maid Service",
          headerLargeTitle: true,
        }}
      />
      <Stack.Screen
        name="booking-confirmation"
        options={{
          title: "Booking Confirmed",
          headerShown: false,
        }}
      />
    </Stack>
  );
}
