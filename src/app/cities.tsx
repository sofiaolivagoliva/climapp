import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import citiesData from "../../data/cities.json";

const Cities = () => {
    console.log(citiesData);

    return (
        <LinearGradient colors={["#00457D", "#05051F"]} style={style.container}>
            {/* (city => () nome do objeto que representa cada cidade. 
        key={city.city}> é como um id para cada "lista" de cada cidade, onde conterão "temp, city(nome)" e outros elementos do arquivo importado "cities.json"
        defini o key sendo o nome da cidade(que terá a suua lista) */}
            {citiesData.map(city => (
                <View key={city.city} style={style.listItem}>
                    <Text style={style.cityName}>{city.city}</Text>
                </View>
            ))}
        </LinearGradient>
    )
};

export default Cities;

const style = StyleSheet.create({
    // flex: 1: para ocupar a tela inteira, flexbox
    container: {
        flex: 1,
        paddingHorizontal: 16,
        gap: 16,
    },
    listItem: {
        height: 63,
        width: "100%",
        backgroundColor: "rgba(255,255,255, 0.15)",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 16,

    },
    cityName: {
        color: "#fff",
        fontSize: 16,
        fontWeight: 500,
        fontFamily: "Montserrat_500Medium",
    }
});