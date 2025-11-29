import {
  View,
  Text,
  Image,
  SafeAreaView,
  StyleSheet,
  Pressable,
  TouchableOpacity,
} from "react-native";

const Avatar = () => {

  return(
    <Image
          style={styles.avatar}
          source={{
            uri: "https://i.pinimg.com/originals/8a/b7/ff/8ab7ffa95a3f975d16ffb0895241f9d9.jpg",
          }}
        />
  )
}

const styles = StyleSheet.create({
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
});

export default Avatar;
