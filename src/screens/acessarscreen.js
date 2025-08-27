import React from 'react';
import { StyleSheet } from 'react-native';
import { View, Text, TouchableOpacity, Image, Dimensions, TextInput } from 'react-native';
import { useState } from 'react';
import Checkbox from 'expo-checkbox';

const windowWidht = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export default AcessarScreen = ({navigation}) => {
    const [checado, setchecado] = useState(false);

    return (
        <View style={style.central}>
            <View style={[{justifyContent: 'flex-start'}]}>
                <Text style={style.titulo}>Acesse</Text>
                <Text style={style.subtitulo}>com Email e senha</Text>
                <View style={style.espaco}>
                    <Text>Email</Text>
                    <TextInput style={[style.inputs]} placeholder='Digite seu email'/>
                </View>

                <View style={style.espaco}>
                    <Text>Senha</Text>
                    <TextInput style={[style.inputs]} placeholder='Digite sua senha' textContentType='password'/>
                    {/* <Image source={require('../imagens/Google.png')} style={style.icon}/> */}
                </View>
                
                <View style={[style.espaco, {flexDirection: 'row', justifyContent: 'space-between'}]}>

                    <View style={[{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}]}>
                        <View style={[{flexDirection: 'row'}]}>
                            <Checkbox value={checado} onValueChange={setchecado} style={[{marginRight: 10, borderColor: '#18cc74'}]}/>
                            <Text>Lembrar senha</Text>
                        </View>
                    </View>

                    <TouchableOpacity>
                        <Text>Esqueci minha senha</Text>
                    </TouchableOpacity>

                </View>

                <View style={[{flexDirection: 'row', justifyContent: 'space-between', marginBottom: windowHeight * 0.08}]}>
                    <TouchableOpacity style={[style.botao, { backgroundColor: '#18cc74', marginRight: windowWidht*0.05}]}>
                        <Text style={[{color: 'white'}]}>Acessar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={style.botao}>
                        <Text>Cadastrar</Text>
                    </TouchableOpacity>
                </View>

                <View style={[style.espaco, {flexDirection: 'row', alignItems: 'center'}]}> 
                    <View style={[{width: windowWidht*0.3, height:1, borderWidth: 0.5}]}></View>
                    <Text> Ou continue com </Text>
                    <View style={[{width: windowWidht*0.3, height:1, borderWidth: 0.5}]}></View>
                </View>    
                
                <View style={[{flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: windowWidht*0.25}]}>
                    <Image source={require('../imagens/Google.png')} />
                    <Image source={require('../imagens/Facebook.png')} />
                </View>
            </View>
        </View>
    );
};

const style = StyleSheet.create({
    central: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 0.88,
    }, 

    titulo: {
        fontSize: windowWidht * 0.1,
    },

    subtitulo: {
        fontSize: windowWidht * 0.04,
        marginBottom: windowWidht * 0.06
    },

    letras: {
        color: 'white'
    },

    icon: {
        width: windowWidht * 0.02,
        height: windowWidht * 0.02,
        backgroundColor: 'white'
    },

    botao: {
        justifyContent: 'center',
        alignItems: 'center',
        width: windowWidht * 0.42,
        height: windowWidht * 0.2,
        borderColor: '#18cc74',
        flexDirection: 'row',
        padding: 10,
        borderBlockColor: '#18cc74',
        borderWidth: 2,
        borderRadius: 10
    },

    inputs: {
        borderRadius: 10, 
        // height: windowWidht*0.05, 
        // width: windowWidht*0.4
        height: windowWidht*0.2, 
        width: windowWidht*0.9,
        borderColor: '#18cc74',
        backgroundColor: 'lightgray',
        borderRadius: 10,
        paddingLeft: 10
    },

    espaco: {
        marginBottom: windowHeight * 0.03,
    },

});

