
import { LinearGradient } from "expo-linear-gradient";
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";
export default function Index() {
  return (
    <LinearGradient colors={["#00457D", "#05051F"]} style={style.container}>
      <Image source={require("../../assets/logo/cloud.png")} />
      <Image source={require("../../assets/imagens/weather.png")} />
      <Text>Boas-vindas!</Text>
      
      <TouchableOpacity onPress={() => console.log("Botão pressionado!")}>
        <Text>Entrar</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

});

// import { Text, View } from "react-native";

// export default function Index() {
//   return (
//     <View
//       style={{
//         flex: 1,
//         backgroundColor: "red",
//         justifyContent: "center",
//         alignItems: "center",
//       }}
//     >
//       <Text style={{ color: "white", fontSize: 24 }}>
//         TESTE CLIMAPP
//       </Text>
//     </View>
//   );
// }
