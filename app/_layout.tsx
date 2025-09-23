import Colors from "@/components/shared/Colors";
import { Tabs } from "expo-router";
import { Image, StyleSheet } from "react-native";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../assets/images/tabs/01.png")}
              style={[styles.icon, focused && styles.activeIcon]}
            />
          ),
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            // Prevent default
            e.preventDefault();

            // Reset Home screen state
            navigation.reset({
              index: 0,
              routes: [{ name: "home" }],
            });
          },
        })}
      />
      <Tabs.Screen
        name="doctor"
        options={{
          title: "Doctor",
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../assets/images/tabs/02.png")}
              style={[styles.icon, focused && styles.activeIcon]}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="medicine"
        options={{
          title: "Medicine",
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../assets/images/tabs/03.png")}
              style={[styles.icon, focused && styles.activeIcon]}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="report"
        options={{
          title: "Report",
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../assets/images/tabs/04.png")}
              style={[styles.icon, focused && styles.activeIcon]}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: "Live Chat",
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../assets/images/tabs/05.png")}
              style={[styles.icon, focused && styles.activeIcon]}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    bottom: 40,
    backgroundColor: Colors.WHITE,
    borderRadius: 30,
    height: 80,
    elevation: 1,
    marginHorizontal: 20,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 12,
  },

  tabLabel: {
    fontSize: 12,
    fontWeight: "500",
    color: "#22A45D",
    marginBottom: -10,
  },
  icon: {
    width: 20,
    height: 20,
  },
  activeIcon: {
    transform: [{ scale: 1.6 }],
  },
});
