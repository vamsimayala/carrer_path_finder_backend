const express = require("express");
const router = express.Router();

const {
  getCareers
} = require("../controllers/skillPathCareerController");

router.get("/", getCareers);

module.exports = router;