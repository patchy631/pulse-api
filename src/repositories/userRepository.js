const db = require("./db");
const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcryptjs");

const UserRepository = {
  create({ email, name, password, role = "member", teamId = null }) {
    const id = uuidv4();
    const passwordHash = bcrypt.hashSync(password, 10);

    db.prepare(`
      INSERT INTO users (id, email, name, password_hash, role, team_id)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(id, email, name, passwordHash, role, teamId);

    return UserRepository.findById(id);
  },

  findById(id) {
    return db.prepare(
      "SELECT id, email, name, role, team_id, created_at, updated_at FROM users WHERE id = ?"
    ).get(id);
  },

  findByEmail(email) {
    return db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  },

  findByTeam(teamId) {
    return db.prepare(
      "SELECT id, email, name, role, created_at FROM users WHERE team_id = ?"
    ).all(teamId);
  },

  update(id, fields) {
    const allowed = ["name", "email", "role", "team_id"];
    const updates = [];
    const values = [];

    for (const [key, value] of Object.entries(fields)) {
      if (allowed.includes(key)) {
        updates.push(`${key} = ?`);
        values.push(value);
      }
    }

    if (updates.length === 0) return UserRepository.findById(id);

    updates.push("updated_at = datetime('now')");
    values.push(id);

    db.prepare(`UPDATE users SET ${updates.join(", ")} WHERE id = ?`).run(...values);
    return UserRepository.findById(id);
  },

  verifyPassword(user, password) {
    return bcrypt.compareSync(password, user.password_hash);
  },
};

module.exports = UserRepository;
