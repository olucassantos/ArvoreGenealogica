import { Text, View, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
    return (
        <View>
            <Text>Árvore Genealógica Família Santos</Text>

            <Button
                title="Ver Árvore"
                onPress={ () => navigation.navigate('EuScreen') }
            />
        </View>
    );
}