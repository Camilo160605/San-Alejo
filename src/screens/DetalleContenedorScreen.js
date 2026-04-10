import { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { obtenerObjetosPorContenedor, eliminarObjeto } from '../services/objetoService';

export default function DetalleContenedorScreen({ route, navigation }) {
  const { contenedor } = route.params;
  const [objetos, setObjetos] = useState([]);

  const cargarObjetos = () => {
    const data = obtenerObjetosPorContenedor(contenedor.id);
    setObjetos(data);
  };

  useFocusEffect(
    useCallback(() => {
      cargarObjetos();
    }, [])
  );

  const confirmarEliminarObjeto = (id) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Seguro que deseas eliminar este objeto?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            eliminarObjeto(id);
            cargarObjetos();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{contenedor.nombre}</Text>
      <Text style={styles.texto}>{contenedor.descripcion}</Text>
      <Text style={styles.texto}>📍 {contenedor.ubicacion}</Text>

      <Text style={styles.subtitulo}>Objetos</Text>

      {objetos.length === 0 ? (
        <Text>Este contenedor está vacío. Agrega los objetos que hay dentro.</Text>
      ) : (
        <FlatList
          data={objetos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text>{item.descripcion}</Text>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => confirmarEliminarObjeto(item.id)}
              >
                <Text style={styles.deleteText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      <TouchableOpacity
        style={styles.boton}
        onPress={() =>
          navigation.navigate('AgregarObjeto', { idContenedor: contenedor.id })
        }
      >
        <Text style={styles.botonTexto}>+ Agregar objeto</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  texto: { fontSize: 16, marginBottom: 4 },
  subtitulo: { fontSize: 20, fontWeight: 'bold', marginVertical: 16 },
  card: {
    backgroundColor: '#f2f2f2',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  nombre: { fontSize: 18, fontWeight: 'bold', marginBottom: 6 },
  boton: {
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  botonTexto: { color: '#fff', fontWeight: 'bold' },
  deleteButton: {
    marginTop: 10,
    backgroundColor: '#dc3545',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteText: { color: '#fff', fontWeight: 'bold' },
});