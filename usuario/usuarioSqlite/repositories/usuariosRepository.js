import {db} from '../database/database';

export const insertarUsuario=async(nombre,edad)=>{
    //Consulta normal (insertar)
    await db.runAsync('insert into usuarios(nombre, edad) values (?,?)', [nombre,edad]);
};
export const obtenerUsuarios=async()=>{
    //Consulta normal (comsultar)
    return await db.getAllAsync('select * from usuarios');
};
export const obtenerUsuarioPorId = async (id) => {
  return await db.getFirstAsync('select * from usuarios where id=?', [id]);
};
export const actualizarUsuario=async(id, nombre, edad)=>{
    //Consulta normal (actualizar)
    await db.runAsync('update usuarios set nombre=?, edad=? where id=?', [nombre, edad, id]);
};
export const eliminarUsuario=async(id)=>{
    //Consulta normal (elimnar)
    await db.runAsync('delete from usuarios where id=?', [id]);
};