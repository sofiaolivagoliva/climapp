import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { useEffect } from 'react';

// hook para BUSCAR dados
const CityDetails = () => {
    const searchParams = useLocalSearchParams();

    const handleData = async () => {
        try{
            const responde = await fetch("https://climapp-api.vercel.app/api")
            const respondeJSON = await responde.json();
            const city = responseJSON.find((cityData) => cityData.city === searchParams.cityName);
            // .find(): procura e pega o (elemento) de um ARRAY.
            console.log(city);
        } catch (e){
            console.log(e)
        }
    };
    
    useEffect{() => {
        handleData()
    },[]}
    
    return <View />
};

export default CityDetails;

// async e await: Elas permitem executar tarefas que demoram algum tempo sem bloquear o restante do programa.
// O console.log esta carregando "responde" antes do fetch (que demora s para carregar).
// coloque "async" é utilizado antes de uma função para indicar que ela trabalha de forma assíncrona.
// async: indica que a função é assíncrona (continua executando outras tarefas até carregar esta).
// síncrona: aguarda o carregamento do elemento para continuar.

     