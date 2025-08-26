const bcrypt = require("bcryptjs");

let users = [
  { username: "Heshan", password: bcrypt.hashSync("123", 10), id: "A001", role: "admin" },
  { username: "Shahein", password: bcrypt.hashSync("456", 10), id: "A002", role: "user" },
  { username: "Isuru", password: bcrypt.hashSync("789", 10), id: "A003", role: "user" },
  {username: "Hashan", password: bcrypt.hashSync("741", 10), id: "A004", role: "student" }
];

const safeUser = (user) => ({
  username: user.username,
  id: user.id,
  role: user.role,
});

const getAllUsers = () => users.map(safeUser);

const findUserByUsername = (username) => users.find((u) => u.username === username);

const createUser = ({ username, password, id, role }) => {
  const hashedPassword = bcrypt.hashSync(password, 10);
  const newUser = { username, password: hashedPassword, id, role };
  users.push(newUser);
  return safeUser(newUser);
};

const updateUserPassword = (username, newPassword) => {
  const user = findUserByUsername(username);
  if (!user) return null;
  user.password = bcrypt.hashSync(newPassword, 10);
  return safeUser(user);
};

const authenticateUser = (username, password) => {
  const user = findUserByUsername(username);
  if (!user) return null;

  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) return null;

  return safeUser(user);
};

module.exports = {
  getAllUsers,
  findUserByUsername,
  createUser,
  updateUserPassword,
  authenticateUser,
};
