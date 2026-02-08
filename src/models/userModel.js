import db from "../config/db.js";

export const UserModel = {
  async getAll() {
    const result = await db.query(
      "SELECT * FROM users ORDER BY created_at DESC",
    );
    return result.rows;
  },

  async findById(id) {
    const result = await db.query("SELECT * FROM users WHERE id = $1", [id]);
    return result.rows[0];
  },

  async findByName(name) {
    const result = await db.query("SELECT * FROM users WHERE name = $1", [
      name,
    ]);
    return result.rows[0];
  },

  async create({ name }) {
    const result = await db.query(
      `
      INSERT INTO users (name)
      VALUES ($1)
      RETURNING *`,
      [name],
    );
    return result.rows[0];
  },

  async update(query, values) {
    const result = await db.query(query, values);
    return result.rows[0];
  },

  async delete(userId) {
    const result = await db.query("DELETE FROM users WHERE id = $1", [userId]);
    return result.rowCount;
  },
};
