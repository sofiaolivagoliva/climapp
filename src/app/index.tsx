
import MaterialIcon from "@expo/vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Index() {
  const router = useRouter()
  return (
    <LinearGradient colors={["#00457D", "#05051F"]} style={style.container}>
      <TouchableOpacity onPress={() => console.log("atualizar página")} style={style.buttonCloud}>
        <Image source={require("../../assets/logo/cloud.png")}style={style.cloud} />
      </TouchableOpacity>

      <Image source={require("../../assets/logo/logo.png")} />
      <Image source={require("../../assets/imagens/weather.png")} />
      <Text style={style.title}>Boas-vindas!</Text>

      <TouchableOpacity onPress={() => router.push("/cities")} style={style.button}>
        {/* adição do caminho para cities em "router.push()", o nome inserido em stack no layout.tsx deve ser o mesmo que o nome do arquivo, caso contrário não funcionará */}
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
    fontWeight: "400",
    fontFamily: "Montserrat_400Regular",
  },
  cloud: {
    bottom: 120,
    left: -160,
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
    fontFamily: "Montserrat_600SemiBold",
  },
  // buttonCloud: {
  // },
});
