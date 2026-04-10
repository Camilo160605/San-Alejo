import db from '../database/db';

export const obtenerContenedores = () => {
  return db.getAllSync('SELECT * FROM contenedor ORDER BY id DESC');
};

export const insertarContenedor = (nombre, descripcion, ubicacion) => {
  return db.runSync(
    'INSERT INTO contenedor (nombre, descripcion, ubicacion) VALUES (?, ?, ?)',
    [nombre, descripcion, ubicacion]
  );
};

export const eliminarContenedor = (id) => {
  return db.runSync('DELETE FROM contenedor WHERE id = ?', [id]);
};