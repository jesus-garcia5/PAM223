import React, { useState } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
} from 'react-native';

import { useLocalSearchParams, router } from 'expo-router';

import { eliminarUsuario } from '../services/usuarioService';

export default function DetallaUsuarioScreen() {
  const params = useLocalSearchParams();

  const [modalVisible, setModalVisible] = useState(false);

  const confirmarEliminacion = async () => {
    try {
      await eliminarUsuario(params.id.toString());

      setModalVisible(false);
      router.back();
    } catch (error) {
      alert(error.message || 'No se pudo eliminar el usuario');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>
        Detalle del Usuario
      </Text>

      <View style={styles.card}>
        <Text style={styles.nombre}>
          {params.nombre}
        </Text>

        <View style={styles.linea} />

        <Text style={styles.info}>
          Edad: {params.edad} años
        </Text>
      </View>

      <Pressable
        style={styles.botonActualizar}
        onPress={() =>
          router.push({
            pathname: '/actualiza',
            params: {
              id: params.id,
              nombre: params.nombre,
              edad: params.edad,
            },
          })
        }
      >
        <Text style={styles.textoBoton}>
          Actualizar Usuario
        </Text>
      </Pressable>

      <Pressable
        style={styles.botonEliminar}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.textoBoton}>
          Eliminar Usuario
        </Text>
      </Pressable>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.fondoModal}>
          <View style={styles.modal}>
            <Text style={styles.tituloModal}>
              Eliminar usuario
            </Text>

            <Text style={styles.infoModal}>
              ¿Seguro que deseas eliminar este usuario?
            </Text>

            <View style={styles.botonesModal}>
              <Pressable
                style={styles.botonCancelar}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.textoBoton}>
                  Cancelar
                </Text>
              </Pressable>

              <Pressable
                style={styles.botonConfirmar}
                onPress={confirmarEliminacion}
              >
                <Text style={styles.textoBoton}>
                  Eliminar
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  nombre: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
  },

  linea: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 10,
  },

  info: {
    fontSize: 16,
    color: '#4B5563',
  },

  botonActualizar: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },

  botonEliminar: {
    backgroundColor: '#DC2626',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  textoBoton: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  fondoModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    width: '100%',
  },

  tituloModal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 10,
  },

  infoModal: {
    fontSize: 16,
    color: '#4B5563',
    marginBottom: 20,
  },

  botonesModal: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },

  botonCancelar: {
    backgroundColor: '#6B7280',
    padding: 12,
    borderRadius: 8,
  },

  botonConfirmar: {
    backgroundColor: '#DC2626',
    padding: 12,
    borderRadius: 8,
  },
});
