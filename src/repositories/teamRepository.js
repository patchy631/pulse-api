const db = require("./db");
const { v4: uuidv4 } = require("uuid");

const TeamRepository = {
  create({ name, description, createdBy }) {
    const id = uuidv4();

    db.prepare(`
      INSERT INTO teams (id, name, description, created_by)
      VALUES (?, ?, ?, ?)
    `).run(id, name, description || null, createdBy);

    return TeamRepository.findById(id);
  },

  findById(id) {
    return db.prepare("SELECT * FROM teams WHERE id = ?").get(id);
  },

  findAll() {
    return db.prepare("SELECT * FROM teams ORDER BY created_at DESC").all();
  },

  getMemberCount(teamId) {
    return db.prepare(
      "SELECT COUNT(*) as count FROM users WHERE team_id = ?"
    ).get(teamId).count;
  },
};

module.exports = TeamRepository;
