import db from '../database/db';

export const obtenerObjetosPorContenedor = (idContenedor) => {
  return db.getAllSync(
    'SELECT * FROM objeto WHERE id_contenedor = ? ORDER BY id DESC',
    [idContenedor]
  );
};

export const insertarObjeto = (nombre, descripcion, idContenedor) => {
  return db.runSync(
    'INSERT INTO objeto (nombre, descripcion, id_contenedor) VALUES (?, ?, ?)',
    [nombre, descripcion, idContenedor]
  );
};

export const eliminarObjeto = (id) => {
  return db.runSync('DELETE FROM objeto WHERE id = ?', [id]);
};