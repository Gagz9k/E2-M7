const pool = require('./db');

// Obtener todos los usuarios

async function obtenerUsuarios() {
  try {
    const resultado = await pool.query('SELECT * FROM usuarios');
    console.log('Lista de usuarios:');
    console.log(resultado.rows);
  } catch (error) {
    console.error('Error al obtener los usuarios:', error);
  }
}

// Obtener usuario por email de forma segura

async function obtenerUsuarioPorEmail(email) {
  try {
    const consulta = 'SELECT * FROM usuarios WHERE email = $1';
    const valores = [email];

    const resultado = await pool.query(consulta, valores);

    console.log(`Resultado para ${email}:`);
    console.log(resultado.rows);
  } catch (error) {
    console.error('Error al buscar usuario por email:', error);
  }
}

// Func principal

async function main() {
  await obtenerUsuarios();

  await obtenerUsuarioPorEmail('user@example.com');
  await obtenerUsuarioPorEmail('noexiste@mail.com');

  await pool.end();
}

main();