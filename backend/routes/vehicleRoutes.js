const express = require("express");
const router = express.Router();
const { getAvailableVehicles } = require("../controllers/vehicleController");

router.get("/available", getAvailableVehicles);

module.exports = router;
