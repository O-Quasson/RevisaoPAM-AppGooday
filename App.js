import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/homescreen';
import AcessarScreen from './src/screens/acessarscreen';

const stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer >
      <stack.Navigator initialRouteName='Home'>
        <stack.Screen name="Home" component={HomeScreen} />
        <stack.Screen name="Acessar" component={AcessarScreen} />
      </stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
