import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Switch, TextInput, Alert, Button} from 'react-native';
import {useState} from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function App(){
  const[nombre, setNombre] = useState('');
  const[carrera, setCarrera] = useState('');
  const [semestre, setSemestre] =useState('');

  const[taller, setTaller] = useState(false);
  const[constancia, setConstancia] = useState(false);
  const[deportes, setDeportes] = useState(false);

  const registrar = () => {

    if( nombre === '' || carrera === ''|| semestre === ''){
      Alert.alert('Campos imcompletos debes llenar todos los campos.');
      return;
    }
    if(isNaN(semestre)){
      Alert.alert('ERROR El semestre debe de ser un número');
      return;
    }
    
    Alert.alert('Registro exitoso', 
      '\nNombre: '+ nombre + 
      '\nCarrera: '+ carrera+ 
      '\nSemestre: '+ semestre+
      '\nTaller: '+(taller ? 'si':'no')+
      '\nConstancia: '+(constancia ? 'si':'no')+
      '\nDeportes: '+(deportes ? 'si':'no')
    );


  };
  return (
    <SafeAreaView style={styles.safe}>
    <View style={styles.header}>
      <Text style={styles.titulo}>Registro de Evento Universitario</Text>
      <StatusBar style="auto" />
      <View style={styles.container}>
        <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
        />
        <TextInput
        style={styles.input}
        placeholder="Carrera"
        value={carrera}
        onChangeText={setCarrera}
        />
        <TextInput
        style={styles.input}
        placeholder="Semestre"
        value={semestre}
        onChangeText={setSemestre}
        />
        <Text style={styles.opciones}>Opciones</Text>
        <View style={styles.opcion}>
          <Text>¿Asistiras al taller?</Text>
          <Switch
          value={taller}
          onValueChange={(valor) => setTaller(valor)}
          />
        </View>
        <View style={styles.opcion}>
          <Text>¿Requiere constancia?</Text>
          <Switch
          value={constancia}
          onValueChange={(valor) => setConstancia(valor)}
          />
        </View>
        <View style={styles.opcion}>
          <Text>¿Participara en deportes?</Text>
          <Switch
          value={deportes}
          onValueChange={(valor) => setDeportes(valor)}
          />
        </View>
        
        <Button
        title="Registrar"
        onPress={registrar}
        />

        
        
      </View>

    </View>
    </SafeAreaView>

    
  );

  

};




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo:{
    fontSize:32,
    fontStyle: 'italic',
    fontWeight: 'bold',
    padding:15,
  },
  header:{
    padding:30,
    backgroundColor: 'rgb(237, 236, 255)',
    alignContent:'center',
    flex:1,

  },
  opciones:{
    fontSize:25,
    fontWeight:'bold',
  },
  input:{
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    
  },
  opcion:{
    flexDirection:'row',
  },
  safe:{
    flex:1,

  }
});
