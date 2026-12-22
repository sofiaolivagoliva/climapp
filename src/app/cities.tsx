import MaterialIcon from "@expo/vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Keyboard, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import citiesData from "../../data/cities.json";


// filtragem para ignorar acentos também
const normalizeText = (text: string) => {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
};
// "NFD" separa os caracteres acentuados em duas partes: a letra e o acento.
// replace() substitui uma parte do texto por outra.
// / /	Delimita a expressão regular.
// []	Define um conjunto de caracteres.
// \u0300-\u036f	Intervalo Unicode de sinais diacríticos combinantes.
// g	Procura todas as ocorrências, não somente a primeira.
// ""	Substitui os caracteres encontrados por nada.


const Cities = () => {
    const router = useRouter();
// useRouter usado para navegar para elementos ou arquivos, como se fosse um link. router.push() é usado para navegar para uma rota específica.
    const [search, setSearch] = useState("");
    const [filteredCities, setFilteredCities] = useState(citiesData);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        console.log(search);
        const newFilteredCities = citiesData.filter((city) => normalizeText(city.city).includes(normalizeText(search)));
        setFilteredCities(newFilteredCities);
    }, [search]);
    // search: é o campo que receberá o texto da PermissionsAndroid, é a "pesquisa".
    // setSearch: vai atualizar o search, atribuir o que a pessoa escreveu à search.
    // useState	Criar e atualizar estados (informações).
    // ultimo []: é o que vai ser alterado. "sempre que isso for alterado,realize esse useEffect".
    // filter(): percorre as cidades e mantém aquelas que correspondem à pesquisa.
    // includes() verifica se um texto contém outro texto.

    // Função que fecha o teclado quando o usuário pressiona a lupa de pesquisa
    const handleSearch = () => {
        Keyboard.dismiss();
    };

    return (
        <LinearGradient colors={["#00457D", "#05051F"]} style={style.container}>
            <View style={style.inputContainer}>
                <TextInput style={style.input}
                    placeholder="Digite a cidade"
                    placeholderTextColor="#FFFFFF"
                    value={search}
                    onChangeText={(value) => setSearch(value)}

                />
                <Pressable
                    onPress={handleSearch}
                    hitSlop={10}
                    onHoverIn={() => setIsHovered(true)}
                    onHoverOut={() => setIsHovered(false)}
                    style={({ pressed }) => ({
                        opacity: pressed || isHovered ? 0.5 : 1,
                        transform: [
                            { scale: pressed ? 0.95 : isHovered ? 1.05 : 1 },
                            { rotate: pressed ? "8deg" : "0deg" },
                        ],
                    })}
                >
                    {({ pressed }) => (
                        <MaterialIcon
                            name="search"
                            size={24}
                            color={pressed || isHovered ? "#b5d2ec" : "#FFFFFF"}
                        />
                    )}
                </Pressable>
            </View>
            <ScrollView>
                <View />
                {/* (city => () nome do objeto que representa cada cidade. 
            key={city.city}> é como um id para cada "lista" de cada cidade, onde conterão "temp, city(nome)" e outros elementos do arquivo importado "cities.json"
            defini o key sendo o nome da cidade(que terá a suua lista) */}
                {filteredCities.map((city) => (
                    <TouchableOpacity onPress={() => router.push(`/${city.city}`)}
                     key={city.city} style={style.listItem}>
                        <Image source={require("../../assets/icones/iconeTemperatura.png")} />
                        <Text style={style.cityName}>{city.city.replace(", ", " - ")}</Text>
                        <Text style={style.cityTemp}>{city.temp}°</Text>
                    </TouchableOpacity>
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
        fontSize: 16,
        fontFamily: "Montserrat_500Medium",
    },
    input: {
        flex: 1,
        color: "#FFFFFF",
        fontSize: 16,
        fontFamily: "Montserrat_500Medium",
    },
});