import ThemedView from "@/components/shared/ThemedView";
import { StyleSheet, Text } from "react-native";

const Home = () => {
  return (
    <ThemedView style={styles.container} safe={true}>
      <Text style={{ fontWeight: "700" }}>This is Doctor Page</Text>
      <Text>
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever
        since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book. It has survived not only five
        centuries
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
