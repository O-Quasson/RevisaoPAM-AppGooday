import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text, TouchableOpacity, Image, Dimensions } from 'react-native';

const windowWidht = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export default HomeScreen = ({navigation}) => {

    const navegarAcessar = () => {
        navigation.navigate("Acessar");
    }

    return (
        <View style={style.central}>
            <Image source={require('../imagens/casual_dog.png')} style={style.imagem}/>
            <Text style={style.titulo}>Ótimo dia!</Text>
            <Text style={style.subtitulo}>Como deseja acessar?</Text>
            <TouchableOpacity style={style.botaoGoogle}>
                <Image source={require('../imagens/Google.png')} style={style.icon}/>
                <Text style={[{marginLeft: windowWidht * 0.01, color: 'white'}]}>Fazer login com o Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={style.botao} onPress={navegarAcessar}>
                <Text>Outras opções</Text>
            </TouchableOpacity>
        </View>
    );
};

const style = StyleSheet.create({
    central: {
        justifyContent: 'center',
        alignItems: 'center',
        // flex: 1,
        flex: 0.7
    },  
    
    imagem: {
        //para pc
        // width: windowWidht * 0.20,
        // height: windowWidht * 0.16,
        //para mobile
        width: windowWidht * 0.6,
        height: windowWidht * 0.5,
        marginBottom: windowHeight * 0.03,
        resizeMode: "cover"
    },

    icon: {
        // width: windowWidht * 0.02,
        // height: windowWidht * 0.02,
        width: windowWidht * 0.08,
        height: windowWidht * 0.08,
        backgroundColor: 'white',
        aspectRatio: 42/42
    },

    botaoGoogle: {
        justifyContent: 'center',
        alignItems: 'center',
        // width: windowWidht * 0.5,
        // height: windowWidht * 0.03,
        width: windowWidht * 0.8,
        height: windowWidht * 0.12,
        flexDirection: 'row',
        backgroundColor: '#18cc74',
        padding: 10,
        // marginBottom: windowWidht * 0.02,
        marginBottom: windowWidht * 0.06, 
        borderRadius: 10
    },

    botao: {
        justifyContent: 'center',
        alignItems: 'center',
        // width: windowWidht * 0.5,
        // height: windowWidht * 0.03,
        width: windowWidht * 0.8,
        height: windowWidht * 0.12,
        borderColor: '#18cc74',
        flexDirection: 'row',
        padding: 10,
        borderBlockColor: '#18cc74',
        borderWidth: 2,
        borderRadius: 10
    },

    titulo: {
        // fontSize: windowWidht * 0.03,
        fontSize: windowWidht * 0.1,
    },

    subtitulo: {
        // fontSize: windowWidht * 0.017,
        // marginBottom: windowWidht * 0.02
        fontSize: windowWidht * 0.04,
        marginBottom: windowWidht * 0.06
    },

    letras: {
        color: 'white'
    }

});