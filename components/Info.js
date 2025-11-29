import {
  View,
  Text,
  Image,
  SafeAreaView,
  StyleSheet,
  Pressable,
  TouchableOpacity,
} from "react-native";

const Name = () => {

  return(
    <View style={styles.textContainer}>
          <Text style={styles.name}>Статная Кэт</Text>
          <Text style={styles.title}>Frontend Developer</Text>
          <Text style={styles.bio}>Принимаю плату в виде корма!</Text>
          <Text style={styles.bio}>Работаю только в ночное время суток.</Text>
        </View>
  )
}

const styles = StyleSheet.create({
  textContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
    textAlign: "center",
  },
  title: {
    fontWeight: "500",
    fontSize: 16,
    color: "#CF788E",
    marginBottom: 8,
    textAlign: "center",
  },
  bio: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
  },
});

export default Name;
