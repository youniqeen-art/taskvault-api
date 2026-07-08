const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config');
const AppError = require('../utils/AppError');

// In-memory store for learning purposes — replace with a database in production
const users = new Map();

const register = async ({ email, password, name }) => {
  if (users.has(email)) {
    throw new AppError('An account with this email already exists.', 409);
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = {
    id: crypto.randomUUID(),
    email,
    name,
    password: hashedPassword,
    createdAt: new Date().toISOString(),
  };

  users.set(email, user);

  const token = generateToken(user);

  return {
    user: sanitizeUser(user),
    token,
  };
};

const login = async ({ email, password }) => {
  const user = users.get(email);

  if (!user) {
    throw new AppError('Invalid email or password.', 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new AppError('Invalid email or password.', 401);
  }

  const token = generateToken(user);

  return {
    user: sanitizeUser(user),
    token,
  };
};

const getProfile = (userId) => {
  const user = [...users.values()].find((u) => u.id === userId);

  if (!user) {
    throw new AppError('User not found.', 404);
  }

  return sanitizeUser(user);
};

const generateToken = (user) => {
  return jwt.sign({ id: user.id, email: user.email }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });
};

const sanitizeUser = (user) => ({
  id: user.id,
  email: user.email,
  name: user.name,
  createdAt: user.createdAt,
});

module.exports = { register, login, getProfile };
