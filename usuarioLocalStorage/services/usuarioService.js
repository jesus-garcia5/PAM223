import {
  obtenerUsuarios,
  guardarUsuarios,
} from '../storage/localStorage';

export async function listarUsuarios() {
  return await obtenerUsuarios();
}

export async function registrarUsuario(usuario) {
  if (!usuario.nombre || !usuario.edad) {
    throw new Error('Nombre y edad son obligatorios');
  }

  const usuarios = await obtenerUsuarios();

  const nuevoUsuario = {
    id: Date.now().toString(),
    nombre: usuario.nombre,
    edad: Number(usuario.edad),
  };

  usuarios.push(nuevoUsuario);

  const guardado = await guardarUsuarios(usuarios);

  if (!guardado) {
    throw new Error('No se pudo guardar el usuario');
  }

  return nuevoUsuario;
}

export async function actualizarUsuario(id, datos) {
  const usuarios = await obtenerUsuarios();

  const usuariosActualizados = usuarios.map((usuario) =>
    usuario.id.toString() === id.toString()
      ? { ...usuario, ...datos }
      : usuario
  );

  const guardado = await guardarUsuarios(usuariosActualizados);

  if (!guardado) {
    throw new Error('No se pudo actualizar el usuario');
  }

  return usuariosActualizados;
}

export async function eliminarUsuario(id) {
  const usuarios = await obtenerUsuarios();

  const usuariosActualizados = usuarios.filter(
    (usuario) => usuario.id.toString() !== id.toString()
  );

  const guardado = await guardarUsuarios(usuariosActualizados);

  if (!guardado) {
    throw new Error('No se pudo eliminar el usuario');
  }

  return usuariosActualizados;
}
