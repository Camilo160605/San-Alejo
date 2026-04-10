import { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { insertarObjeto } from '../services/objetoService';

export default function FormObjetoScreen({ route, navigation }) {
  const { idContenedor } = route.params;

  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const guardarObjeto = () => {
    if (!nombre.trim() || !descripcion.trim()) {
      Alert.alert('Validación', 'Todos los campos son obligatorios');
      return;
    }

    insertarObjeto(nombre, descripcion, idContenedor);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nombre del objeto"
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
      />
      <TextInput
        placeholder="Descripción del objeto"
        value={descripcion}
        onChangeText={setDescripcion}
        style={styles.input}
      />

      <TouchableOpacity style={styles.boton} onPress={guardarObjeto}>
        <Text style={styles.botonTexto}>Guardar objeto</Text>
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