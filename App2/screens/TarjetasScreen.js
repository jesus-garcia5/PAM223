
/*1. ZONA DE IMPORTACIONES */
import { StatusBar } from 'expo-status-bar';
import { StyleSheet,View} from 'react-native';
import { Perfil } from '../components/Perfil';

/*2. ZONA DE MAIN(conponentes o screens)*/
export default function TarjetasScreen() {
  return (

    <View style={styles.container}>
      
      <Perfil nombre="jesus garcia" 
      carrera="TIID"
      materia="app movil"
      cuatri="4"
      style={styles.tarjeta1}/>

      <Perfil nombre="diego" 
      carrera="sistemas"
      materia="app movil"
      cuatri="13"
      style={styles.tarjeta2}/>

      <Perfil nombre="pedro" 
      carrera="TIID"
      materia="app movil"
      cuatri="8"
      style={styles.tarjeta3}/>

      <StatusBar style="auto" />
    </View>

  );
}

/*3 ZONA ESTILOS*/
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    flexDirection:'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tarjeta1:{backgroundColor:'rgb(193, 160, 227)'},
  tarjeta2:{backgroundColor:'rgb(139, 255, 113)'},
  tarjeta3:{backgroundColor:'rgb(113, 219, 255)'},
});
