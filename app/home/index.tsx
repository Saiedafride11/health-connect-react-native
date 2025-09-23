import HomeAppointmentSection from "@/components/home/HomeAppointmentSection";
import HomeSearch from "@/components/home/HomeSearch";
import HomeSliderSection from "@/components/home/HomeSliderSection";
import HomeTabs from "@/components/home/HomeTabs";
import HomeTopSection from "@/components/home/HomeTopSection";
import ThemedView from "@/components/shared/ThemedView";
import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";

const Home = () => {
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  return (
    <ThemedView style={styles.container} safe={true}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {isSearchOpen ? (
          <HomeSearch
            setIsSearchOpen={setIsSearchOpen}
            searchText={searchText}
            setSearchText={setSearchText}
          />
        ) : (
          <>
            <HomeTopSection
              setIsSearchOpen={setIsSearchOpen}
              setSearchText={setSearchText}
            />
            {!isServiceOpen ? (
              <>
                <HomeSliderSection />
                <HomeAppointmentSection
                  isServiceOpen={isServiceOpen}
                  setIsServiceOpen={setIsServiceOpen}
                />
                <HomeTabs />
              </>
            ) : (
              <>
                <HomeAppointmentSection
                  isServiceOpen={isServiceOpen}
                  setIsServiceOpen={setIsServiceOpen}
                />
              </>
            )}
          </>
        )}
      </ScrollView>
    </ThemedView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: 20,
    paddingBottom: 0,
  },
});
