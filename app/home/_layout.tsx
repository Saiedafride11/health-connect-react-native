import { Stack } from "expo-router";
import { SafeAreaView, StyleSheet } from "react-native";

export default function HomeLayout() {
  return (
    <SafeAreaView style={styles.container}>
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
