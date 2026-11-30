import * as repo from '../repositories/usuariosRepository';

const datosValidos=(nombre,edad)=>{
    const letras = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü ]+$/;
    return nombre.trim() !== '' && letras.test(nombre.trim()) && Number(edad)>0;
};

export const agregarUsuario=async(nombre,edad)=>{
    if(!datosValidos(nombre,edad)) return false;
    await repo.insertarUsuario(nombre.trim(), Number(edad));
    return true;
};

export const listarUsuarios=()=> repo.obtenerUsuarios();

export const modificarUsuario=async(id,nombre,edad)=>{
    if(!datosValidos(nombre, edad)) return false;
    await repo.actualizarUsuario(id, nombre.trim(), Number(edad));
    return true;
}

export const borrarUsuario=(id)=>repo.eliminarUsuario(id);

export const buscarUsuario = (id) => repo.obtenerUsuarioPorId(id);

