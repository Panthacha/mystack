import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name='index' options={{title: "Home"}} />
      <Stack.Screen name='contact' options={{title: "Contact Us"}} />
      <Stack.Screen name='education' options={{title: "My Education"}} />
    </Stack>
  )
}
