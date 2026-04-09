const db = require("./db");
const { v4: uuidv4 } = require("uuid");

const ActivityRepository = {
  create({ userId, teamId, type, title, description, metadata }) {
    const id = uuidv4();

    db.prepare(`
      INSERT INTO activities (id, user_id, team_id, type, title, description, metadata)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      id, userId, teamId, type, title,
      description || null,
      metadata ? JSON.stringify(metadata) : null
    );

    return ActivityRepository.findById(id);
  },

  findById(id) {
    return db.prepare(`
      SELECT a.*, u.name as user_name, t.name as team_name
      FROM activities a
      JOIN users u ON a.user_id = u.id
      JOIN teams t ON a.team_id = t.id
      WHERE a.id = ?
    `).get(id);
  },

  findByTeam(teamId, { page = 1, limit = 20 } = {}) {
    const offset = (page - 1) * limit;

    const activities = db.prepare(`
      SELECT a.*, u.name as user_name
      FROM activities a
      JOIN users u ON a.user_id = u.id
      WHERE a.team_id = ?
      ORDER BY a.created_at DESC
      LIMIT ? OFFSET ?
    `).all(teamId, limit, offset);

    const total = db.prepare(
      "SELECT COUNT(*) as count FROM activities WHERE team_id = ?"
    ).get(teamId).count;

    return { activities, total, page, limit };
  },

  findByUser(userId, { page = 1, limit = 20 } = {}) {
    const offset = (page - 1) * limit;

    const activities = db.prepare(`
      SELECT a.*, t.name as team_name
      FROM activities a
      JOIN teams t ON a.team_id = t.id
      WHERE a.user_id = ?
      ORDER BY a.created_at DESC
      LIMIT ? OFFSET ?
    `).all(userId, limit, offset);

    const total = db.prepare(
      "SELECT COUNT(*) as count FROM activities WHERE user_id = ?"
    ).get(userId).count;

    return { activities, total, page, limit };
  },

  getTeamStats(teamId) {
    return db.prepare(`
      SELECT
        type,
        COUNT(*) as count,
        DATE(created_at) as date
      FROM activities
      WHERE team_id = ?
      GROUP BY type, DATE(created_at)
      ORDER BY date DESC
      LIMIT 100
    `).all(teamId);
  },
};

module.exports = ActivityRepository;
