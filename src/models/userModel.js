import { pool } from "../config/db";

export async function ensureLeadsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS leads (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      phone VARCHAR(40) NOT NULL,
      email VARCHAR(190) NOT NULL,
      website VARCHAR(255) DEFAULT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

export async function createLead({ name, phone, email, website, message }) {
  await ensureLeadsTable();

  const [result] = await pool.execute(
    `INSERT INTO leads (name, phone, email, website, message) VALUES (?, ?, ?, ?, ?)`,
    [name, phone, email, website || null, message]
  );

  return result;
}
