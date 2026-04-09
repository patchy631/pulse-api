const AuthService = require("../services/authService");
const UserRepository = require("../repositories/userRepository");

const authController = {
  register(req, res, next) {
    try {
      const result = AuthService.register(req.validated);
      res.status(201).json({ data: result, error: null });
    } catch (err) {
      next(err);
    }
  },

  login(req, res, next) {
    try {
      const result = AuthService.login(req.validated);
      res.json({ data: result, error: null });
    } catch (err) {
      next(err);
    }
  },

  me(req, res, next) {
    try {
      const user = UserRepository.findById(req.user.id);
      if (!user) return res.status(404).json({ data: null, error: "User not found" });
      res.json({ data: { user }, error: null });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = authController;
