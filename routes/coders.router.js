const express = require("express");
const router = express.Router();
const codersController = require("../controller/coders.controller");

router.post("/create", codersController);

module.exports = router;
