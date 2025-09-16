import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./screens/HomeScreen";
import EuScreen from "./screens/EuScreen";
import PaiScreen from "./screens/PaiScreen";
import MaeScreen from "./screens/MaeScreen";

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator>

                <Stack.Screen 
                    name="HomeScreen" 
                    component={HomeScreen} 
                    options={{ title: "Página Inicial" }}
                />

                <Stack.Screen 
                    name="EuScreen" 
                    component={EuScreen} 
                    options={{ title: "Eu" }}
                />

                <Stack.Screen 
                    name="PaiScreen" 
                    component={PaiScreen} 
                    options={{ title: "Meu Pai" }}
                />

                <Stack.Screen 
                    name="MaeScreen" 
                    component={MaeScreen} 
                    options={{ title: "Minha Mãe" }}
                />  

            </Stack.Navigator>
        </NavigationContainer>
    );
}