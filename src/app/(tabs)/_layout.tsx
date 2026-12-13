import { tabs } from "@/assets/constants/data";
import clsx from "clsx";
import { Tabs } from "expo-router";
import { Image, ImageSourcePropType, View } from "react-native";

type TabIconProps = {
  focused: boolean;
  icon: ImageSourcePropType;
};

const TabIcon = ({ focused, icon }: TabIconProps) => {
  return (
    <View className="tabs-icon">
      <View className={clsx("tabs-pill", focused && "tabs-active")}>
        <Image source={icon} resizeMode="contain" className="tabs-glyph"/>
      </View>
    </View>
  );
};

const TabLayout = () => {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} icon={tab.icon} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
};

export default TabLayout;
