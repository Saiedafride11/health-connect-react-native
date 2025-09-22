import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Colors from "../shared/Colors";
import ThemedView from "../shared/ThemedView";

const tabs = ["Online Service", "24X7 Service", "Other"];

const onlineServices = [
  {
    title: "HomeCall",
    icon: require("../../assets/images/icon/home-tab/01.png"),
  },
  {
    title: "Pharmacy",
    icon: require("../../assets/images/icon/home-tab/02.png"),
  },
  {
    title: "Physiotherapy",
    icon: require("../../assets/images/icon/home-tab/03.png"),
  },
  { title: "Shop", icon: require("../../assets/images/icon/home-tab/04.png") },
];

const twentyFourServices = [
  {
    title: "Ambulance",
    icon: require("../../assets/images/icon/home-tab/05.png"),
  },
  {
    title: "Emergency",
    icon: require("../../assets/images/icon/home-tab/06.png"),
  },
  {
    title: "Pharmacy",
    icon: require("../../assets/images/icon/home-tab/07.png"),
  },
  {
    title: "Indoor",
    icon: require("../../assets/images/icon/home-tab/08.png"),
  },
];

const otherServices = [
  {
    title: "Tourism",
    icon: require("../../assets/images/icon/home-tab/09.png"),
  },
  {
    title: "Package",
    icon: require("../../assets/images/icon/home-tab/10.png"),
  },
];

export default function HomeTabs() {
  const [activeIndex, setActiveIndex] = useState(0);

  const { width } = Dimensions.get("window");
  const tabWidth = (width - 50) / 3;
  const tabContentWidth = (width - 40) / 4;

  return (
    <ThemedView style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabs}>
        {tabs.map((tab, idx) => {
          const isActive = activeIndex === idx;
          return (
            <ImageBackground
              key={idx}
              source={
                isActive
                  ? require("../../assets/images/bg/home-tab-bg.png")
                  : null
              }
              imageStyle={{ borderRadius: 30 }}
            >
              <Pressable
                key={idx}
                style={[styles.tab, { width: tabWidth }]}
                onPress={() => setActiveIndex(idx)}
              >
                <Text
                  style={[styles.tabText, isActive && styles.activeTabText]}
                >
                  {tab}
                </Text>
              </Pressable>
            </ImageBackground>
          );
        })}
      </View>

      {/* Content */}
      <View style={styles.contentBox}>
        <View
          style={[
            styles.contentContainer,
            { justifyContent: activeIndex ? "center" : "space-between" },
          ]}
        >
          {[onlineServices, twentyFourServices, otherServices][
            activeIndex
          ]?.map((item, idx) => (
            <View
              key={idx}
              style={[styles.cardWrapper, { width: tabContentWidth }]}
            >
              <TouchableOpacity>
                <View style={styles.card}>
                  <View style={styles.iconWrapper}>
                    <Image
                      source={item.icon}
                      style={styles.icon}
                      resizeMode="contain"
                    />
                  </View>
                </View>
                <Text style={styles.label}>
                  {item.title && item.title.length > 7
                    ? item.title.slice(0, 7) + "..."
                    : item.title}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
  },
  tabs: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#707070",
    borderRadius: 25,
    padding: 4,
    backgroundColor: "#fff",
  },
  tab: {
    paddingVertical: 7,
    alignItems: "center",
    borderRadius: 20,
  },
  tabText: {
    color: Colors.PRIMARY,
    fontWeight: "600",
  },
  activeTabText: {
    color: "#fff",
  },
  contentBox: {
    marginTop: 20,
    alignItems: "center",
  },
  contentContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },

  cardWrapper: {
    alignItems: "center",
    textAlign: "center",
    marginBottom: 140,
  },
  card: {
    width: 70,
    height: 70,
    borderWidth: 1,
    borderColor: Colors.PRIMARY,
    borderRadius: 12,
    backgroundColor: Colors.WHITE,
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapper: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.PRIMARY,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    width: 25,
    height: 25,
    tintColor: Colors.WHITE,
  },

  label: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.PRIMARY,
    textAlign: "center",
    marginTop: 5,
  },
});
