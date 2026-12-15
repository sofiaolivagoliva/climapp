import { StyleSheet, Text, View } from "react-native";
import { images, }
import { LinearGradient } from "expo-linear-gradient";

export default function Index() {
  return (
    <View style={styles.container}>
      <LinearGradient colors={["#007AFF", "#00C6FF"]} style={styles.gradient}>
        <image source={images.logo} style={{ width: 200, height: 200 }} />
        <Text>Edit src/app/index.tsx to edit this screen.</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

});
