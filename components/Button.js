import {
  View,
  Text,
  Image,
  SafeAreaView,
  StyleSheet,
  Pressable,
  TouchableOpacity,
} from "react-native";

const Butt = () => {
  return (
    <View style={styles.boxBtn}>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.txtButton}>ПОДПИСАТЬСЯ</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#CF788E",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 8,
  },
  txtButton: {
    fontWeight: "600",
    color: "white",
  },
});

export default Butt;
