
/*1. ZONA DE IMPORTACIONES */
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image} from 'react-native';
import {Saludo} from './components/Saludo';
import {Saludo2} from './components/Saludo2';
import { Perfil } from './components/Perfil';

/*2. ZONA DE MAIN(conponentes o screens)*/
export default function App() {
  return (

    <View style={styles.container}>
      <Text>Hola mundo react native</Text>
      <Image source={require('./assets/wave.png')}></Image>
      <Saludo></Saludo>
      <Saludo2></Saludo2>
      <Perfil nombre="jesus garcia" 
      carrera="TIID"
      materia="app movil"
      cuatri="4"/>
      <StatusBar style="auto" />
    </View>

  );
}

/*3 ZONA ESTILOS*/
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
