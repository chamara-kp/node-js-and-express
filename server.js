const expresss = require("express");

const app = expresss();

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/about", (req, res) => {
  res.send("This is the about page");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

app.get("/", (req, res) => {
  console.log(req.method);
  console.log(req.url);
  res.send("about page");
});

app.get("/user", (req, res) => {
  res.json([
    {
      name: "John Doe",
      age: 30,
      email: "john.doe@example.com",
    },
    {
      name: "Jane Doe",
      age: 25,
      email: "jane.doe@example.com",
    },
  ]);
});
