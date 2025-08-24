const express = require("express");
const router = express.Router();
const codersController = require("../controller/coders.controller");

router.post("/create", codersController.createCoder);
router.get("/fetch", codersController.getCoders);

module.exports = router;
