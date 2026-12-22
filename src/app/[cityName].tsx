import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { useEffect } from 'react';

// hook para BUSCAR dados
const CityDetails = () => {
    const searchParams = useLocalSearchParams();

    const handleData = () => {
        try{
            const responde = fetch("https://climapp-api.vercel.app/api")
        
        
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