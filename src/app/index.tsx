
import MaterialIcon from "@expo/vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient";
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Index() {
  return (
    <LinearGradient colors={["#00457D", "#05051F"]} style={style.container}>
      <TouchableOpacity >
        <Image source={require("../../assets/logo/cloud.png")}style={style.cloud} />
      </TouchableOpacity>

      <Image source={require("../../assets/logo/logo.png")} />
      <Image source={require("../../assets/imagens/weather.png")} />
      <Text style={style.title}>Boas-vindas!</Text>

      <TouchableOpacity style={style.button}>
        <Text style={style.buttonTitle}>Entrar</Text>
        <MaterialIcon name="arrow-forward" size={24} color={"#01080E"} />
      </TouchableOpacity>
    </LinearGradient>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 64,
    paddingVertical: 79,
    paddingHorizontal: 32,
  },
  texto: {
    fontSize: 20,
    color: "#fff",
  },
  title: {
    fontSize: 25,
    color: "#fff",
  },
  cloud: {
    bottom: 140,
    left: -170,
    maxWidth: 30,
    maxHeight: 30,
  },
  button: {
    width: "100%",
    height: 40,
    backgroundColor: "#7693FF",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 32,
    flexDirection: "row",
    gap: 8,
  },
  buttonTitle: {
    color: "#01080E",
    fontSize: 20,
    fontWeight: "600",
  },
});
