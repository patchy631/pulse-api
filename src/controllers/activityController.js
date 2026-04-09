const ActivityRepository = require("../repositories/activityRepository");

const activityController = {
  create(req, res, next) {
    try {
      if (!req.user.teamId) {
        return res.status(400).json({ data: null, error: "You must belong to a team to create activities" });
      }

      const activity = ActivityRepository.create({
        ...req.validated,
        userId: req.user.id,
        teamId: req.user.teamId,
      });

      res.status(201).json({ data: { activity }, error: null });
    } catch (err) {
      next(err);
    }
  },

  listByTeam(req, res, next) {
    try {
      if (!req.user.teamId) {
        return res.status(400).json({ data: null, error: "You must belong to a team" });
      }

      const result = ActivityRepository.findByTeam(req.user.teamId, req.validatedQuery);
      res.json({ data: result, error: null });
    } catch (err) {
      next(err);
    }
  },

  listByUser(req, res, next) {
    try {
      const result = ActivityRepository.findByUser(req.params.userId, req.validatedQuery);
      res.json({ data: result, error: null });
    } catch (err) {
      next(err);
    }
  },

  getTeamStats(req, res, next) {
    try {
      if (!req.user.teamId) {
        return res.status(400).json({ data: null, error: "You must belong to a team" });
      }

      const stats = ActivityRepository.getTeamStats(req.user.teamId);
      res.json({ data: { stats }, error: null });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = activityController;
