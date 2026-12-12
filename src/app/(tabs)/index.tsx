import { Link } from "expo-router";
import "../../../global.css"
import { Text, View } from "react-native";
 
export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link href="/onboarding" className="mt-4 rounded-full bg-primary text-white px-4 py-2">
        <Text className="text-white">Get Started</Text>
      </Link>
      <Link href="/(auth)/sign-in" className="mt-4 rounded-full bg-primary text-white px-4 py-2">
        <Text className="text-white">Go to Sign In</Text>
      </Link>
      <Link href="/(auth)/sign-up" className="mt-4 rounded-full bg-primary text-white px-4 py-2">
        <Text className="text-white">Go to Sign Up</Text>
      </Link>
      <Link href="/subscription/spotify"> Spotify Subscriptions</Link>

      <Link href={{ pathname: "/[id]", params: { id: "claude" } }}>
        Claude Max subscription
      </Link>

    </View>
  );
}