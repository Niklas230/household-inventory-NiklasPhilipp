import mysql from "mysql2/promise";

//create reusable SQL connection Pool

const pool = mysql.createPool({
    //login details loaded from env.local
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

export default pool;