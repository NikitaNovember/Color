const express = require("express");
const exphbs = require("express-handlebars");
const path = require("path");

const app = express();
const PORT = 3000;

// Настройка Handlebars
app.engine("hbs", exphbs.engine({ extname: ".hbs" }));
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

// Подключение статических файлов
app.use(express.static(path.join(__dirname, "public")));

// Маршруты для каждой страницы
app.get("/", (req, res) => res.redirect("/velvet")); // редирект на первую тему
app.get("/velvet", (req, res) => res.render("velvet",{theme: "velvet"}));
app.get("/cranberry", (req, res) => res.render("cranberry",{theme: "cranberry"}));
app.get("/azure", (req, res) => res.render("azure",{theme: "azure"}));
app.get("/golden", (req, res) => res.render("golden",{theme: "golden"}));
app.get("/midnight", (req, res) => res.render("midnight",{theme: "midnight"}));

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
