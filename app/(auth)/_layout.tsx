import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="login"
        options={{
          title: "Sign In",
          headerLargeTitle: true,
        }}
      />
      <Stack.Screen
        name="register"
        options={{
          title: "Create Account",
          headerLargeTitle: true,
        }}
      />
    </Stack>
  );
}
