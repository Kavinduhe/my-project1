
const express = require("express");
const {
  getUsers,
  addUser,
  updatePassword,
  login,
} = require("../controllers/userContoller");

const router = express.Router();

router.get("/", getUsers);
router.post("/", addUser);
router.put("/:username/password", updatePassword);
router.post("/login", login);

module.exports = router;

