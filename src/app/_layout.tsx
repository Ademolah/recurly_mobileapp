import { SplashScreen, Stack } from "expo-router";
import "../../global.css";
import { useFonts } from "expo-font";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: "(tabs)",
};

const CUSTOM_FONTS = {
  "sans-regular": require("../../assets/fonts/PlusJakartaSans-Regular.ttf"),
  "sans-bold": require("../../assets/fonts/PlusJakartaSans-Bold.ttf"),
  "sans-medium": require("../../assets/fonts/PlusJakartaSans-Medium.ttf"),
  "sans-semibold": require("../../assets/fonts/PlusJakartaSans-SemiBold.ttf"),
  "sans-extrabold": require("../../assets/fonts/PlusJakartaSans-ExtraBold.ttf"),
  "sans-light": require("../../assets/fonts/PlusJakartaSans-Light.ttf"),
};

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(CUSTOM_FONTS);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="onboarding" />
    </Stack>
  );
}