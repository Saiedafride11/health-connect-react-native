import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import Swiper from "react-native-swiper";
import Colors from "../shared/Colors";
import ThemedView from "../shared/ThemedView";

export default function HomeSliderSection() {
  const images = [
    require("../../assets/images/bg/twenty-years.png"),
    require("../../assets/images/bg/twenty-years.png"),
    require("../../assets/images/bg/twenty-years.png"),
  ];

  return (
    <ThemedView style={styles.container}>
      <Text style={styles.title}>Featured Items</Text>

      <View style={styles.sliderWrapper}>
        <Swiper
          autoplay
          showsPagination
          dotStyle={styles.dot}
          activeDotStyle={styles.activeDot}
          paginationStyle={{ top: 140 }}
        >
          {images?.map((img, index) => (
            <Image key={index} source={img} style={styles.image} />
          ))}
        </Swiper>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: Colors.LIGHT_BLACK,
    marginLeft: 10,
    marginBottom: -20,
  },
  sliderWrapper: {
    height: 150,
    borderRadius: 15,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  dot: {
    backgroundColor: Colors.PRIMARY,
    width: 8,
    height: 8,
    borderRadius: 4,
    margin: 55,
  },
  activeDot: {
    backgroundColor: Colors.PRIMARY,
    width: 25,
    height: 10,
    borderRadius: 5,
    margin: 55,
  },
});
