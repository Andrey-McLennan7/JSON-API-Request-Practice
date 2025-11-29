import fs from "fs";
import express from "express";

const app = express();
const port = 3000;

const recipesJSON = fs.readFileSync("./recipe.json", "utf-8");
const recipesObjectArray = JSON.parse(recipesJSON);

let index = undefined;

app.set("views", "./views");
app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("index", { recipe: recipesObjectArray[index] });
});

app.post("/recipe", (req, res) => {
    index = parseInt(req.body.choice, 10);
    res.redirect("/");
});

app.listen(port, () => {
    console.log(`Running server on port ${port}`);
})