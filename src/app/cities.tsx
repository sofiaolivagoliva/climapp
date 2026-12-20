import MaterialIcon from "@expo/vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import citiesData from "../../data/cities.json";


const Cities = () => {
    console.log(citiesData);
    const [search, setSearch] = useState("");
    const [filteredCities, setFilteredCities] = useState(citiesData);

    useEffect(() => {
        console.log(search);
        const newFilteredCities = citiesData.filter((city) => city.city.includes(search));
        setFilteredCities(newFilteredCities);
    }, [search]);
    // search: é o campo que receberá o texto da PermissionsAndroid, é a "pesquisa".
    // setSearch: vai atualizar o search, atribuir o que a pessoa escreveu à search.
    // useState	Criar e atualizar estados (informações).
    // ultimo []: é o que vai ser alterado. "sempre que isso for alterado,realize esse useEffect".
    return (
        <LinearGradient colors={["#00457D", "#05051F"]} style={style.container}>
            <View style={style.inputContainer}>
                <TextInput style={style.input}
                    placeholder="Digite a cidade" 
                    value={search}
                    onChangeText={(value) => setSearch(value)}
                    
                />
                <MaterialIcon name="search" size={18} color="#FFFFFF" />
            </View>
            <ScrollView>
                <View/>
                {/* (city => () nome do objeto que representa cada cidade. 
            key={city.city}> é como um id para cada "lista" de cada cidade, onde conterão "temp, city(nome)" e outros elementos do arquivo importado "cities.json"
            defini o key sendo o nome da cidade(que terá a suua lista) */}
                {citiesData.map(city => (
                    <View key={city.city} style={style.listItem}>
                        <Image source={require("../../assets/icones/iconeTemperatura.png")} />
                        <Text style={style.cityName}>{city.city.replace(", ", " - ")}</Text>
                        <Text style={style.cityTemp}>{city.temp}°</Text>
                    </View>
                ))}
                <View />
            </ScrollView>
        </LinearGradient>
    )
};

export default Cities;

const style = StyleSheet.create({
    // flex: 1: para ocupar a tela inteira, flexbox
    container: {
        flex: 1,
        paddingHorizontal: 16,
        paddingVertical: "22%",
        paddingTop: "40%",
    },
    listItem: {
        height: 63,
        width: "100%",
        backgroundColor: "rgba(255,255,255, 0.15)",
        alignItems: "center",
        justifyContent: "space-between",
        borderRadius: 16,
        flexDirection: "row",
        paddingHorizontal: 16,
        marginTop: 16,
    },
    cityName: {
        color: "#fff",
        fontSize: 16,
        fontFamily: "Montserrat_500Medium",
    },
    cityTemp: {
        color: "#fff",
        fontSize: 25,
        fontFamily: "Montserrat_700Bold",
    },
    // scrollList: {
    //     gap: 16,
    // }
    inputContainer: {
        height: 63,
        width: "100%",
        backgroundColor: "rgba(255,255,255, 0.15)",
        borderRadius: 24,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
    },
    input: {
        color: "#FFFFFF",
        fontSize: 16,
        fontFamily: "Montserrat_500Medium",
    },
});