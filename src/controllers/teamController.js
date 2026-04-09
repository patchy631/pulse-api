const TeamRepository = require("../repositories/teamRepository");
const UserRepository = require("../repositories/userRepository");

const teamController = {
  create(req, res, next) {
    try {
      const team = TeamRepository.create({
        ...req.validated,
        createdBy: req.user.id,
      });

      // Auto-assign creator to the team
      UserRepository.update(req.user.id, { team_id: team.id });

      res.status(201).json({ data: { team }, error: null });
    } catch (err) {
      next(err);
    }
  },

  list(req, res, next) {
    try {
      const teams = TeamRepository.findAll();
      res.json({ data: { teams }, error: null });
    } catch (err) {
      next(err);
    }
  },

  get(req, res, next) {
    try {
      const team = TeamRepository.findById(req.params.id);
      if (!team) return res.status(404).json({ data: null, error: "Team not found" });

      const members = UserRepository.findByTeam(team.id);
      const memberCount = TeamRepository.getMemberCount(team.id);

      res.json({ data: { team, members, memberCount }, error: null });
    } catch (err) {
      next(err);
    }
  },

  join(req, res, next) {
    try {
      const team = TeamRepository.findById(req.params.id);
      if (!team) return res.status(404).json({ data: null, error: "Team not found" });

      const user = UserRepository.update(req.user.id, { team_id: team.id });
      res.json({ data: { user, team }, error: null });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = teamController;
