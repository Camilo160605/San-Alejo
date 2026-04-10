import { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { obtenerContenedores, eliminarContenedor } from '../services/contenedorService';

export default function ContenedoresScreen({ navigation }) {
  const [contenedores, setContenedores] = useState([]);

  const cargarContenedores = () => {
    const data = obtenerContenedores();
    setContenedores(data);
  };

  useFocusEffect(
    useCallback(() => {
      cargarContenedores();
    }, [])
  );

  const confirmarEliminar = (id) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Seguro que deseas eliminar este contenedor?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            eliminarContenedor(id);
            cargarContenedores();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {contenedores.length === 0 ? (
        <Text style={styles.emptyText}>
          No hay contenedores. Agrega tu primera caja, maleta o cajón.
        </Text>
      ) : (
        <FlatList
          data={contenedores}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('DetalleContenedor', { contenedor: item })}
            >
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text>{item.descripcion}</Text>
              <Text>{item.ubicacion}</Text>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => confirmarEliminar(item.id)}
              >
                <Text style={styles.deleteText}>Eliminar</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}

      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate('AgregarContenedor')}
      >
        <Text style={styles.botonTexto}>+ Agregar contenedor</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 16 },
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