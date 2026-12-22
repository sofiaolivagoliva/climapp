import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";

// hook para BUSCAR dados
const CityDetails = () => {
    const searchParams = useLocalSearchParams();
    console.log(searchParams)
    
    return <View />
};

export default CityDetails;