const { Pool } = require('pg');

const pool = new Pool({
  user: 'usuario',
  host: 'localhost',
  database: 'BBDD',
  password: 'pass',
  port: 5432,
});

module.exports = pool;