import express from 'express';
import mysql from 'mysql2/promise';

const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));

// for Express to get values using POST method
app.use(express.urlencoded({ extended: true }));

// setting up database connection pool
const pool = mysql.createPool({
  host: "YOUR_HOSTNAME",
  user: "YOUR_USERNAME",
  password: "YOUR_PASSWORD",
  database: "YOUR_DATABASE",
  connectionLimit: 10,
  waitForConnections: true
});

// test connection
const conn = await pool.getConnection();
console.log("Connected to MySQL database");
conn.release();

// routes
app.get('/', (req, res) => {
  res.send('Hello Express app!');
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

