/*1. ZONA DE IMPORTACIONES */
import { StyleSheet,View,Text,Button} from 'react-native';



/*2. ZONA DE MAIN(conponentes o screens)*/
export default function SafeScreen() {
  return (

    <View style={styles.container}>
        <Text>Aqui va la practica 10</Text>
        
        
      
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
  
});
