import {
  View,
  Text,
  Image,
  SafeAreaView,
  StyleSheet,
  Pressable,
  TouchableOpacity,
} from "react-native";


const Skills= () => {

const skill =[ 'Помогаю', 'Болтаю', 'Мешаю']

return (
  <View  style={styles.skills}>
    {skill.map((skill, index) =>
    <Text key={index} style={styles.skill}>
    {skill}
    </Text>)}
  </View>
);
};


const styles = StyleSheet.create({
  skills: {
    paddingVertical: 6,
    width: `auto`,
    flexDirection: "row",
    flexWrap: `wrap`,
    justifyContent: `center`,
    alignItems: `center`,
    gap: 20,
    marginBottom: 16,
  },
  skill: {
    color: "white",
    backgroundColor: "#753D71",
    padding: 8,
    paddingHorizontal: 15,
    borderRadius: 50,
  },
})

export default Skills;
