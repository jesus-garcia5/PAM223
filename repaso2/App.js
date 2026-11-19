import { StatusBar } from 'expo-status-bar';

import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Alert,
  Button,
  FlatList,
  ImageBackground,
  ActivityIndicator,
  SafeAreaView
} from 'react-native';

import { useState, useEffect } from 'react';

export default function App() {

  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [genero, setGenero] = useState('');

  const [libros, setLibros] = useState([]);

  const [cargando, setCargando] = useState(false);
  const [splash, setSplash] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setSplash(false);
    }, 2000);
  }, []);

  const registrar = () => {

    if (titulo === '' || autor === '' || genero === '') {
      Alert.alert('Campos incompletos', 'Debes llenar todos los campos.');
      return;
    }

    setCargando(true);

    setTimeout(() => {

      const nuevoLibro = {
        id: Date.now().toString(),
        titulo: titulo,
        autor: autor,
        genero: genero
      };

      setLibros([...libros, nuevoLibro]);

      setTitulo('');
      setAutor('');
      setGenero('');

      setCargando(false);

      Alert.alert('Registro exitoso', 'El libro se agregó correctamente.');

    }, 4000);

  };

  if (splash) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.titulo}>
            Registro de Libros Leídos
          </Text>

          <Text>¡Bienvenido!</Text>

          <ActivityIndicator size="large" />
        </View>
      </SafeAreaView>
    );
  }

  return (

    <SafeAreaView style={styles.safe}>

      <ImageBackground
        source={require('./assets/fondo.jpg')}
        style={styles.fondo}
      >

        <View style={styles.header}>

          <Text style={styles.titulo}>
            Registro de Libros Leídos
          </Text>

          <StatusBar style="auto" />

          <View style={styles.container}>

            <TextInput
              style={styles.input}
              placeholder="Título del libro"
              value={titulo}
              onChangeText={setTitulo}
            />

            <TextInput
              style={styles.input}
              placeholder="Autor"
              value={autor}
              onChangeText={setAutor}
            />

            <TextInput
              style={styles.input}
              placeholder="Género"
              value={genero}
              onChangeText={setGenero}
            />

            <Button
              title="Agregar libro"
              onPress={registrar}
              disabled={cargando}
            />

            {cargando && (
              <View style={styles.cargando}>
                <ActivityIndicator size="large" />
                <Text>Guardando libro...</Text>
              </View>
            )}

            <Text style={styles.subtitulo}>
              Mis libros favoritos
            </Text>

            <FlatList
              data={libros}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.libro}>
                  <Text> Título: {item.titulo}</Text>
                  <Text> Autor: {item.autor}</Text>
                  <Text> Género: {item.genero}</Text>
                </View>
              )}
              ListEmptyComponent={
                <Text>No hay libros registrados.</Text>
              }
            />

          </View>

        </View>

      </ImageBackground>

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#ffffff0d',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
  },

  titulo: {
    fontSize: 32,
    fontStyle: 'italic',
    fontWeight: 'bold',
    padding: 15,
    textAlign: 'center',
  },

  header: {
    padding: 30,
    backgroundColor: 'rgba(237, 236, 255, 0.90)',
    alignContent: 'center',
    flex: 1,
  },

  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    width: '100%',
  },

  safe: {
    flex: 1,
  },

  fondo: {
    flex: 1,
  },

  subtitulo: {
    fontSize: 25,
    fontWeight: 'bold',
    margin: 15,
  },

  libro: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    width: '100%',
  },

  cargando: {
    alignItems: 'center',
    margin: 15,
  },

});
