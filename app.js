const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const path = require("path");
const ownersRouter = require("./routes/ownersRouter");
const productsRouter = require("./routes/productsRouter");
const userRouter = require("./routes/userRouter");

const db = require("./config/mongoose-connection");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.use("/owners", ownersRouter);
app.use("/users", userRouter);
app.use("/products", productsRouter);

app.get("/", (req, res) => {
  res.render("home");
});

app.get("/login", (req, res) => {
  res.render("login");
});

app.get("/shop", (req, res) => {
  res.render("shop");
});

app.get("/product", (req, res) => {
  res.render("product-details");
});

app.get("/cart", (req, res) => {
  res.render("cart");
});

app.get("/checkout", (req, res) => {
  res.render("checkout");
});

app.get("/ordersucess", (req, res) => {
  res.render("ordersucess");
});

app.get("/profile", (req, res) => {
  res.render("profile");
});

app.get("/wishlist", (req, res) => {
  res.render("wishlist");
});

app.listen(3000, (req, res) => {
  console.log("Server Started.");
});
