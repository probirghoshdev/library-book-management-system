import { pool } from "./db";

const createTableQuery = `
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  Name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  role VARCHAR(20) CHECK (role IN ('member', 'admin')) DEFAULT 'member',
  is_active BOOLEAN DEFAULT TRUE,
  last_login TIMESTAMP
)
`;


export const initDB = async () =>{
   await pool.query(createTableQuery);
   console.log("Users table created successfully");
}
