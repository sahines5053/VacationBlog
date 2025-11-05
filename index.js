import express from "express";
import bodyParser from "body-parser";
import ejs from "ejs";

const app = express();
const port = 3001;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.get("/worldtravel", (req, res) => {
  res.render("worldtravel.ejs");
});

app.get("/bestcountriestovisit", (req, res) => {
  res.render("bestcountries.ejs");
});

app.get("/culturelanguage", (req, res) => {
  res.render("culture.ejs");
});

app.get("/politics", (req, res) => {
  res.render("politics.ejs");
});

app.get("/experiences", (req, res) => {
  res.render("experiences.ejs");
});

app.get("/expats", (req, res) => {
  res.render("expats.ejs");
});

app.get("/travelsafe", (req, res) => {
  res.render("travelsafe.ejs");
});

app.get("/winterideas", (req, res) => {
  res.render("winterideas.ejs");
});

app.get("/coupleslocations", (req, res) => {
  res.render("coupleloc.ejs");
});

app.get("/solo", (req, res) => {
  res.render("solo.ejs");
});

app.get("/world", (req, res) => {
  res.render("world.ejs");
});

app.get("/countryside", (req, res) => {
  res.render("countryside.ejs");
});

app.get("/login", (req, res) => {
  res.render("login.ejs");
});


app.post("/submit", (req, res) => {
  const name = req.body["name"];
  const experience = req.body["experience"];
  console.log(name, experience);
  res.render("index.ejs", {
    nameEntry: name,
    experienceEntry: experience
  });
});


app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});