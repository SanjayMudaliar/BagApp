const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");

if (process.env.NODE_ENV === "development") {
  router.post("/create", async (req, res) => {
    let owners = await ownerModel.find();
    if (owners.length > 0) {
      return res
        .status(503)
        .send("You don't have permission to create a new Owner");
    }

    let { fullname, email, password } = req.body;

    let createedOwner = await ownerModel.create({
      fullname,
      email,
      password,
    });

    res.status(201).send(createedOwner);
  });

}

router.get("/", (req, res) => {
  res.send("Welcome Owner");
});

router.get("/dashboard", (req, res) => {
  res.render("./admin/dashboard");
});

router.get("/product", (req, res) => {
  res.render("./admin/product");
});

module.exports = router;
