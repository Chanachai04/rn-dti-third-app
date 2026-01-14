import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerTitleAlign: "center",
          headerStyle: {
            backgroundColor: "green",
          },
          headerTitleStyle: {
            color: "white",
          },
        }}
      />
      <Stack.Screen
        name="signin"
        options={{
          headerBackButtonDisplayMode: "minimal",
          title: "SIGNIN DTI-SAU",
        }}
      />
      <Stack.Screen
        name="signup"
        options={{
          headerBackButtonDisplayMode: "minimal",
          title: "SIGNUP DTI-SAU",
        }}
      />
    </Stack>
  );
}
