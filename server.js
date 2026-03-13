const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

let userName = "";

app.get("/", (req, res) => {
  res.send(`
    <form method="POST" action="/submit">
      <input type="text" name="username" placeholder="Enter your name">
      <button type="submit">Submit</button>
    </form>
  `);
});

app.post("/submit", (req, res) => {
  userName = req.body.username; // store name
  res.redirect("/welcome"); // redirect using GET
});

app.get("/welcome", (req, res) => {
  res.send(`<h1>Hello ${userName}</h1>`);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
