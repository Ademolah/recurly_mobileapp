import { Link } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView} from "react-native-safe-area-context";
import {styled} from 'nativewind'
import { Image } from "react-native";
import images from "@/assets/constants/images";
import { HOME_USER } from "@/assets/constants/data";


const SafeAreaView = styled(RNSafeAreaView)

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <View className="home-header">
        <View className="home-user">
          <Image source={images.avatar} className="home-avatar"/>
          <Text className="home-user-name">{HOME_USER.name}</Text>
        </View>
      </View>

    </SafeAreaView>
  );
}