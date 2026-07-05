const { pool } = require('../config/db');
const { generateSlug } = require('../utils/slugService');

/**
 * Birthday Surprise Model - Database operations
 */
const BirthdayModel = {
  /**
   * Generate a unique slug that doesn't exist in database
   */
  async generateUniqueSlug(maxAttempts = 10) {
    for (let i = 0; i < maxAttempts; i++) {
      const slug = generateSlug(10);
      const existing = await this.findBySlug(slug);
      if (!existing) {
        return slug;
      }
    }
    throw new Error('Failed to generate unique slug after multiple attempts');
  },

  /**
   * Create a new birthday surprise
   */
  async create(data) {
    const {
      slug,
      birthday_name,
      birthday_email,
      sender_name,
      relationship,
      theme,
      message,
      photo,
    } = data;

    const [result] = await pool.execute(
      `INSERT INTO birthday_surprises 
       (slug, birthday_name, birthday_email, sender_name, relationship, theme, message, photo) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        birthday_name,
        birthday_email,
        sender_name,
        relationship,
        theme,
        message || null,
        photo || null,
      ]
    );

    return this.findById(result.insertId);
  },

  /**
   * Find birthday surprise by ID
   */
  async findById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM birthday_surprises WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },

  /**
   * Find birthday surprise by slug
   */
  async findBySlug(slug) {
    const [rows] = await pool.execute(
      'SELECT * FROM birthday_surprises WHERE slug = ?',
      [slug]
    );
    return rows[0] || null;
  },

  /**
   * Update birthday surprise by ID
   */
  async update(id, data) {
    const fields = [];
    const values = [];

    const allowedFields = [
      'birthday_name',
      'birthday_email',
      'sender_name',
      'relationship',
      'theme',
      'message',
      'photo',
    ];

    allowedFields.forEach((field) => {
      if (data[field] !== undefined) {
        fields.push(`${field} = ?`);
        values.push(data[field]);
      }
    });

    if (fields.length === 0) {
      return this.findById(id);
    }

    values.push(id);

    await pool.execute(
      `UPDATE birthday_surprises SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return this.findById(id);
  },

  /**
   * Delete birthday surprise by ID
   */
  async delete(id) {
    const [result] = await pool.execute(
      'DELETE FROM birthday_surprises WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },
};

module.exports = BirthdayModel;
