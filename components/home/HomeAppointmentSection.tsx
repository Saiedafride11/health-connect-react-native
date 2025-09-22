import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Colors from "../shared/Colors";
import ServiceBackButton from "../shared/ServiceBackButton";
import ThemedView from "../shared/ThemedView";

const appointmentBg = require("../../assets/images/bg/appointment-bg.png");
const activeAppointmentBg = require("../../assets/images/bg/appointment-active-bg.png");

const services = [
  {
    title: "My Services",
    icon: require("../../assets/images/icon/services/01.png"),
  },
  {
    title: "General Hospital",
    icon: require("../../assets/images/icon/services/02.png"),
  },
  {
    title: "Dental Hospital",
    icon: require("../../assets/images/icon/services/03.png"),
  },
  {
    title: "My Doctor",
    icon: require("../../assets/images/icon/services/04.png"),
  },
  {
    title: "My Family",
    icon: require("../../assets/images/icon/services/05.png"),
  },
  {
    title: "Appointment",
    icon: require("../../assets/images/icon/services/06.png"),
  },
  {
    title: "My Reports",
    icon: require("../../assets/images/icon/services/07.png"),
  },
  {
    title: "My Orders",
    icon: require("../../assets/images/icon/services/08.png"),
  },
  {
    title: "My Prescription",
    icon: require("../../assets/images/icon/services/09.png"),
  },
];

export default function HomeAppointmentSection({
  isServiceOpen,
  setIsServiceOpen,
}: any) {
  const [activeIndex, setActiveIndex] = useState(0);

  const { width } = Dimensions.get("window");
  const cardWidth = (width - 75) / 3;

  const serviceClick = (idx: number) => {
    setActiveIndex(idx);
    setIsServiceOpen(true);
  };

  const serviceSlice = !isServiceOpen
    ? services?.slice(0, 3)
    : services?.slice(3, 9);

  return (
    <ThemedView style={styles.container}>
      {!isServiceOpen ? (
        <Text style={styles.title}>Appointment & Services</Text>
      ) : (
        <ServiceBackButton setIsServiceOpen={setIsServiceOpen} />
      )}

      <View style={styles.cardWrapper}>
        {serviceSlice?.map((item, idx) => (
          <ImageBackground
            key={idx}
            source={activeIndex === idx ? activeAppointmentBg : appointmentBg}
            imageStyle={{ borderRadius: 30 }}
          >
            <Pressable
              onPress={() => serviceClick(idx)}
              style={[styles.card, { width: cardWidth }]}
            >
              <View style={styles.iconCircle}>
                <Image
                  source={item.icon}
                  style={styles.icon}
                  resizeMode="contain"
                />
              </View>
              <Text
                style={[
                  styles.cardTitle,
                  {
                    color:
                      activeIndex === idx ? Colors.SECONDARY : Colors.WHITE,
                  },
                ]}
              >
                {item.title}
              </Text>
            </Pressable>
          </ImageBackground>
        ))}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: Colors.LIGHT_BLACK,
    marginLeft: 10,
    marginBottom: -10,
  },
  cardWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 11,
    marginTop: 20,
  },
  card: {
    height: 120,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    padding: 5,
    marginHorizontal: 2,
  },
  iconCircle: {
    backgroundColor: Colors.WHITE,
    borderRadius: 40,
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  icon: {
    width: 28,
    height: 28,
  },
  cardTitle: {
    height: 35,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    verticalAlign: "middle",
  },
});
