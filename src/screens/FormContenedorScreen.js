import { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { insertarContenedor } from '../services/contenedorService';

export default function FormContenedorScreen({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [ubicacion, setUbicacion] = useState('');

  const guardarContenedor = () => {
    if (!nombre.trim() || !descripcion.trim() || !ubicacion.trim()) {
      Alert.alert('Validación', 'Todos los campos son obligatorios');
      return;
    }

    insertarContenedor(nombre, descripcion, ubicacion);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
      />
      <TextInput
        placeholder="Descripción"
        value={descripcion}
        onChangeText={setDescripcion}
        style={styles.input}
      />
      <TextInput
        placeholder="Ubicación"
        value={ubicacion}
        onChangeText={setUbicacion}
        style={styles.input}
      />

      <TouchableOpacity style={styles.boton} onPress={guardarContenedor}>
        <Text style={styles.botonTexto}>Guardar contenedor</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  boton: {
    backgroundColor: '#28a745',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonTexto: { color: '#fff', fontWeight: 'bold' },
});