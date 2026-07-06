const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.set("view engine", "ejs");

// Login page
app.get("/", (req, res) => {
    res.render("login");
});

// Login
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {

        // Create cookie
        res.cookie("username", username, {
            maxAge: 60 * 60 * 1000 // 1 hour
        });

        return res.redirect("/dashboard");
    }

    res.send("Invalid Credentials");
});

// Dashboard
app.get("/dashboard", (req, res) => {

    const username = req.cookies.username;

    if (!username) {
        return res.redirect("/");
    }

    res.render("dashboard", { username });
});

// Logout
app.get("/logout", (req, res) => {

    res.clearCookie("username");

    res.redirect("/");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});