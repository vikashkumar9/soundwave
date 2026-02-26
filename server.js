const app = require("./src/app");

require("./db");

app.get("/", (req, res) => {
  res.send("Server running");
});

app.listen(3000, () => console.log("Server started"));
