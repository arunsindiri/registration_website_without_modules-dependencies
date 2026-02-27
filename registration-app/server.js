const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  console.log("User Registered:");
  console.log(name, email, password);

  res.send("Registration successful!");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
