const express = require("express");
const cors = require("cors");
// const dotenv = require("dotenv");
const userRoutes = require("./routes/userRoutes");

// dotenv.config(); 

const app = express();
const port = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);


app.get("/", (req, res) => {
  res.send("API is running...");
});


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
