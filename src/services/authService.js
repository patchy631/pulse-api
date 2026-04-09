const UserRepository = require("../repositories/userRepository");
const { generateToken } = require("../middleware/auth");

const AuthService = {
  register({ email, name, password }) {
    const existing = UserRepository.findByEmail(email);
    if (existing) {
      throw Object.assign(new Error("Email already registered"), { status: 409 });
    }

    const user = UserRepository.create({ email, name, password });
    const token = generateToken(user);

    return { user, token };
  },

  login({ email, password }) {
    const user = UserRepository.findByEmail(email);
    if (!user || !UserRepository.verifyPassword(user, password)) {
      throw Object.assign(new Error("Invalid email or password"), { status: 401 });
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
      team_id: user.team_id,
    });

    return {
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
      token,
    };
  },
};

module.exports = AuthService;
