import React from "react";
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Colors from "../shared/Colors";
import ThemedView from "../shared/ThemedView";

const HomeTopSection = ({ setIsSearchOpen, setSearchText }: any) => {
  return (
    <ImageBackground
      source={require("../../assets/images/bg/header-bg.png")}
      style={styles.bgImage}
      imageStyle={{ borderRadius: 30 }}
    >
      <ThemedView style={styles.contentWrapper}>
        {/* Top Section */}
        <View style={styles.topContentWrapper}>
          <Image
            source={require("../../assets/images/user.png")}
            style={styles.profileImage}
          />

          <View style={styles.textContainer}>
            <Text style={styles.welcome}>Welcome back!</Text>
            <Text style={styles.name}>Rafi Ul Islam</Text>
          </View>

          <TouchableOpacity style={styles.notificationContainer}>
            <Image
              source={require("../../assets/images/icon/notification.png")}
              style={styles.notificationIcon}
            />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>1</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Bottom Section */}
        <View style={styles.searchContentWrapper}>
          <View style={styles.searchBox}>
            <Image
              source={require("../../assets/images/icon/search.png")}
              style={styles.searchIcon}
            />

            <TextInput
              style={styles.input}
              placeholder="Search available.."
              placeholderTextColor="#999"
              onChangeText={(text) => {
                setSearchText(text);
                setIsSearchOpen(true);
              }}
            />

            <Image
              source={require("../../assets/images/icon/menu.png")}
              style={styles.menuIcon}
            />
          </View>

          <TouchableOpacity style={styles.shareButton}>
            <Image
              source={require("../../assets/images/icon/share.png")}
              style={styles.shareIcon}
            />
          </TouchableOpacity>
        </View>
      </ThemedView>
    </ImageBackground>
  );
};

export default HomeTopSection;

const styles = StyleSheet.create({
  bgImage: {
    width: "100%",
    minHeight: 150,
  },
  contentWrapper: {
    paddingTop: 15,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  topContentWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  textContainer: {
    flex: 1,
    marginLeft: 15,
  },
  welcome: {
    color: Colors.WHITE,
    fontSize: 14,
    fontWeight: "300",
  },
  name: {
    color: Colors.WHITE,
    fontSize: 18,
    fontWeight: "bold",
  },
  notificationContainer: {
    position: "relative",
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.WHITE,
    borderRadius: 25,
  },
  notificationIcon: {
    transform: [{ scale: 0.8 }],
  },
  badge: {
    width: 18,
    height: 18,
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: "red",
    borderRadius: 10,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  badgeText: {
    color: Colors.WHITE,
    fontSize: 10,
    fontWeight: "bold",
    textAlign: "center",
  },
  searchContentWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 18,
    paddingHorizontal: 15,
    height: 55,
  },
  searchIcon: {
    width: 22,
    height: 22,
    marginRight: 6,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: "#333",
  },
  menuIcon: {
    width: 22,
    height: 20,
    marginLeft: 5,
  },
  shareButton: {
    marginLeft: 10,
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: Colors.WHITE,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: Colors.BLACK,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  shareIcon: {
    transform: [{ scale: 0.8 }],
  },
});
