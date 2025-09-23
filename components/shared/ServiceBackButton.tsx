import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Colors from "./Colors";

const ServiceBackButton = ({ setIsServiceOpen }: any) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => setIsServiceOpen(false)}
      >
        <Ionicons name="chevron-back" size={20} color={Colors.PRIMARY} />
      </TouchableOpacity>

      <View style={styles.titleWrapper}>
        <View style={styles.doubleLine}>
          <View style={styles.line} />
          <View style={[styles.line, { marginTop: 4 }]} />
        </View>

        <Text style={styles.title}>My Services</Text>

        <View style={styles.doubleLine}>
          <View style={styles.line} />
          <View style={[styles.line, { marginTop: 4 }]} />
        </View>
      </View>
    </View>
  );
};

export default ServiceBackButton;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50,
    marginBottom: 40,
  },
  backButton: {
    width: 35,
    height: 35,
    borderRadius: 35 / 2,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: Colors.BLACK,
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    position: "absolute",
    left: 0,
  },
  titleWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  doubleLine: {
    flexDirection: "column",
    justifyContent: "center",
    marginHorizontal: 8,
  },
  line: {
    width: 45,
    height: 2,
    backgroundColor: "rgba(76,175,80,0.3)",
    borderRadius: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colors.PRIMARY,
    marginHorizontal: 6,
  },
});
