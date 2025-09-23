import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { doctors } from "../fake_date/doctors";
import Colors from "../shared/Colors";
import SearchDoctorsList from "../shared/SearchDoctorsList";
import ThemedView from "../shared/ThemedView";

const HomeSearch = ({ setIsSearchOpen, searchText, setSearchText }: any) => {
  const filteredDoctors = doctors?.filter(
    (doc) =>
      doc.name.toLowerCase().includes(searchText.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchText.toLowerCase())
  );

  const doctorsList = searchText === "" ? doctors : filteredDoctors;
  return (
    <ThemedView>
      {/* Search Card */}
      <View style={styles.searchCardContainer}>
        <View style={styles.backButtonWrapper}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setIsSearchOpen(false)}
          >
            <Ionicons name="chevron-back" size={20} color="#4CAF50" />
          </TouchableOpacity>

          <Text style={styles.title}>Search Doctor's</Text>
        </View>

        {/* Search Bar */}

        {/* Bottom Section */}
        <View style={styles.searchContentWrapper}>
          <View style={styles.searchBox}>
            <Image
              source={require("../../assets/images/icon/search.png")}
              style={styles.searchIcon}
            />

            <TextInput
              style={styles.input}
              placeholder="Search here"
              placeholderTextColor="#999"
              value={searchText}
              onChangeText={setSearchText}
            />

            {searchText.length > 0 && (
              <TouchableOpacity onPress={() => setSearchText("")}>
                <Image
                  source={require("../../assets/images/icon/cross.png")}
                  style={styles.crossIcon}
                />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity style={styles.menuButton}>
            <Image
              source={require("../../assets/images/icon/menu.png")}
              style={styles.menuIcon}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Doctor list */}
      <SearchDoctorsList data={doctorsList} />
    </ThemedView>
  );
};

export default HomeSearch;

const styles = StyleSheet.create({
  searchCardContainer: {
    padding: 25,
    backgroundColor: "#fff",
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 3,
  },
  backButtonWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },
  backButton: {
    width: 35,
    height: 35,
    borderRadius: 35 / 2,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    position: "absolute",
    left: 0,
  },

  title: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
  },
  searchContentWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EBEFF8",
    borderColor: Colors.PRIMARY,
    borderWidth: 1,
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
  crossIcon: {
    transform: [{ scale: 0.8 }],
  },
  menuButton: {
    marginLeft: 10,
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: Colors.WHITE,
    borderColor: Colors.PRIMARY,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  menuIcon: {
    transform: [{ scale: 0.8 }],
  },
});
