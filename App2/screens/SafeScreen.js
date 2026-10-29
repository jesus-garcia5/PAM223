/*1. ZONA DE IMPORTACIONES */
import { StyleSheet,View,Text,Button} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SafeAreaEjemplo from '../components/SafeAreaEjemplo';
import SafeAreaEjemplo from '../components/SafeAreaEjemplo';
import ScrollViewEjemplo from '../components/ScrollViewEjemplo';



/*2. ZONA DE MAIN(conponentes o screens)*/
export default function SafeScreen() {
  return (
    

    <SafeAreaView style={styles.container}>
      <Text>Aqui va la practica 10</Text>
      <SafeAreaEjemplo/>
      <ScrollViewEjemplo/>

    </SafeAreaView>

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
  tituloPrincipal:{
    fontSize:24,
    textWeight: 'bold',
    textAlign: 'center',
    marginBottom:15
  }
  
});
