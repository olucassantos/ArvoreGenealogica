import { Text, View, Button, StyleSheet, Image } from 'react-native';

export default function EuScreen({ navigation }) {
    return (
        <View style={estilos.pagina} >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '60%', marginBottom: 20 }}> 
                <View style={estilos.individuo}>
                    {/* <Image> */}

                    <Button
                        title="Mãe"
                        onPress={ () => navigation.navigate('MaeScreen') }
                    />
                </View>

                <View style={estilos.individuo}>
                    {/* <Image> */}
                    
                    <Button
                        title="Pai"
                        onPress={ () => navigation.navigate('PaiScreen') }
                    />
                </View>
            </View>

            <View style={estilos.individuo}>
                <Image style={estilos.foto} source={require('../assets/fotos/eu.jpeg')} />

                <Text style={estilos.nome}>Lucas Anjos dos Santos (1995 - ?)</Text>
            </View>

        </View>
    );
}

const estilos = StyleSheet.create({
    pagina: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    individuo: {
        display: 'flex',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'black',
        borderRadius: 10,
        padding: 10,
        backgroundColor: '#abeb92ff',
    },
    foto: {
        width: 200,
        height: 300,
    },
    nome: {
        fontSize: 17,
        marginTop: 10,
    }
});