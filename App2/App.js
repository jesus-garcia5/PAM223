
/*1. ZONA DE IMPORTACIONES */
import { StyleSheet,View,} from 'react-native';
import MenuScreen from './screens/MenuScreen';

/*2. ZONA DE MAIN(conponentes o screens)*/
export default function App() {
  return (

    <View style={styles.container}>
      <MenuScreen/>
      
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
