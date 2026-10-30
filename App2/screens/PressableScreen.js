/*1. ZONA DE IMPORTACIONES */
import {useState} from 'react';
import { StyleSheet,View,Text, Switch, Pressable} from 'react-native';

/*2. ZONA DE MAIN(conponentes o screens)*/
export default function PressableScreen() {

  const [encendido, setEncendido] = useState(false);
  const [contador, setContador] = useState(0);
  return (

    <View style={styles.container}>
        <Text style={styles.container}>Práctica: Switch Y Pressable</Text>
        <Switch
          value={encendido}
          onValueChange={(valor) => setEncendido(valor)}
        />
        <Text style={styles.texto}>
          El Switch está: {encendido ? 'Encendido' : 'Apagado'}
        </Text>
        <Pressable 
          style={styles.boton}
          onPress={() => setContador(contador + 1)}
        > 
         <Text style={styles.TextoBoton}>Presióname</Text>
        </Pressable>
        <Text style={styles.texto}>
          Veces presionado: {contador}
        </Text>
      
    </View>

  );
};

/*3 ZONA ESTILOS*/
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  titulo:{
    fontSize:24,
    fontWeight:'bold',
    marginBottom:40,

  },
  texto:{
    fontSize:18,
    marginVertical:15,
  },
  boton:{
    backgroundColor: 'blue',
    padding:15,
    borderRadius:10,
    marginTop:30,

  },
  textoBoton:{
    backgroundColor:'white',
    fontSize:18,
    fontWeight: 'bold',
  },
  
});

