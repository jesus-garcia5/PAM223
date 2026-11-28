const CLAVE_USUARIOS = 'usuarios';

export async function obtenerUsuarios() {
  try {
    const datos = localStorage.getItem(CLAVE_USUARIOS);

    return datos ? JSON.parse(datos) : [];

  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    return [];
  }
}

export async function guardarUsuarios(usuarios) {
  try {
    localStorage.setItem(
      CLAVE_USUARIOS,
      JSON.stringify(usuarios)
    );

    return true;

  } catch (error) {
    console.error('Error al guardar usuarios:', error);
    return false;
  }
}

export async function eliminarUsuarios() {
  try {
    localStorage.removeItem(CLAVE_USUARIOS);

    return true;

  } catch (error) {
    console.error('Error al eliminar usuarios:', error);
    return false;
  }
}
