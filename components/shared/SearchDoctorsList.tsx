import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import Colors from "./Colors";

type Doctor = {
  id: string;
  name: string;
  specialty: string;
};

const SearchDoctorsList = ({ data }: { data: Doctor[] }) => {
  return (
    <View style={styles.scrollWrapper}>
      <ScrollView contentContainerStyle={{ paddingVertical: 10 }}>
        {data?.length === 0 ? (
          <Text style={styles.noResult}>No doctors found</Text>
        ) : (
          data?.map((item) => (
            <View key={item.id} style={styles.cardWrapper}>
              <Image
                source={require("../../assets/images/icon/arrow.png")}
                style={styles.arrowIcon}
              />

              <View style={styles.card}>
                {/* Avatar */}
                <View style={styles.avatar}>
                  <Image
                    source={require("../../assets/images/icon/user.png")}
                    style={styles.userIcon}
                  />
                </View>

                {/* Texts */}
                <View style={styles.texts}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.specialty}>{item.specialty}</Text>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

export default SearchDoctorsList;

const styles = StyleSheet.create({
  scrollWrapper: {
    maxHeight: 500,
    overflow: "hidden",
  },
  noResult: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 16,
    color: "red",
    fontWeight: "600",
  },
  cardWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginHorizontal: 10,
  },
  arrowIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.PRIMARY,
    borderRadius: 10,
    flex: 1,
    padding: 12,
  },
  avatar: {
    width: 45,
    height: 45,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 7,
    marginRight: 10,
  },
  userIcon: {
    transform: [{ scale: 0.6 }],
  },
  texts: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#fff",
  },
  specialty: {
    fontSize: 13,
    color: "#f0f0f0",
    marginTop: 2,
  },
});
