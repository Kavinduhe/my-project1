const {
  getAllUsers,
  findUserByUsername,
  createUser,
  updateUserPassword,
  authenticateUser,
} = require("../sevices/userService");

const getUsers = (req, res) => {
  res.json(getAllUsers());
};

const addUser = (req, res) => {
  const { username, password, id, role } = req.body;

  if (!username || !password || !id || !role) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (findUserByUsername(username)) {
    return res.status(409).json({ message: "Username already exists" });
  }

  const user = createUser({ username, password, id, role });
  res.status(201).json({ message: "User added", user });
};

const updatePassword = (req, res) => {
  const { username } = req.params;
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({ message: "Password is required" });
  }

  const user = updateUserPassword(username, password);
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json({ message: "Password updated", user });
};

const login = (req, res) => {
  const { username, password } = req.body;

  const user = authenticateUser(username, password);
  if (!user)
    return res.status(401).json({ message: "Invalid username or password" });

  res.status(200).json({ message: "Login successful", user });
};

module.exports = { getUsers, addUser, updatePassword, login };
