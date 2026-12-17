import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import citiesData from "../../data/cities.json";

const Cities = () => {
    console.log(citiesData);

    return (
        <LinearGradient colors={["#00457D", "#05051F"]} style={style.container}>
            {citiesData.map(city => (
                <View key={city.city}>
                    <Text>{city.city}</Text>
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
    }
});