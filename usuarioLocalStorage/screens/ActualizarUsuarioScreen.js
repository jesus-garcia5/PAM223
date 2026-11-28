import React, { useState } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

import { useLocalSearchParams, router } from 'expo-router';

import {
  actualizarUsuario as actualizarUsuarioService,
} from '../services/usuarioService';

export default function ActualizarUsuarioScreen() {
  const params = useLocalSearchParams();

  const [nombre, setNombre] = useState(params.nombre?.toString() || '');
  const [edad, setEdad] = useState(params.edad?.toString() || '');

  const actualizarUsuario = async () => {
    if (!nombre.trim() || !edad.trim()) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }

    const edadNumero = Number(edad);

    if (!Number.isInteger(edadNumero) || edadNumero <= 0) {
      Alert.alert('Error', 'Ingresa una edad válida');
      return;
    }

    try {
      await actualizarUsuarioService(params.id.toString(), {
        nombre: nombre.trim(),
        edad: edadNumero,
      });

      Alert.alert(
        'Éxito',
        'Usuario actualizado correctamente',
        [
          {
            text: 'Aceptar',
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Error',
        error.message || 'No se pudo actualizar el usuario'
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>
        Actualizar Usuario
      </Text>

      <View style={styles.formulario}>
        <Text style={styles.label}>
          Nombre
        </Text>

        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Ingresa el nombre"
        />

        <Text style={styles.label}>
          Edad
        </Text>

        <TextInput
          style={styles.input}
          value={edad}
          onChangeText={setEdad}
          placeholder="Ingresa la edad"
          keyboardType="numeric"
        />

        <Pressable
          style={styles.boton}
          onPress={actualizarUsuario}
        >
          <Text style={styles.textoBoton}>
            Guardar Cambios
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 25,
  },

  formulario: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 18,
    backgroundColor: '#FFFFFF',
  },

  boton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 5,
  },

  textoBoton: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
