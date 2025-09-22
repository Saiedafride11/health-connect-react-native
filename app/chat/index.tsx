import ThemedView from "@/components/shared/ThemedView";
import { StyleSheet, Text } from "react-native";

const Home = () => {
  return (
    <ThemedView style={styles.container} safe={true}>
      <Text style={{ fontWeight: "700" }}>This is Live Chat Page</Text>
      <Text>
        Lorem Ipsum is simply dummy text geMaker including versions of Lorem
        Ipsum.geMaker including versions of Lorem Ipsum.
      </Text>
    </ThemedView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
});
