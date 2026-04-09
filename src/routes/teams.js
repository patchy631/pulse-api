const express = require("express");
const router = express.Router();
const teamController = require("../controllers/teamController");
const { authenticate } = require("../middleware/auth");
const { validate } = require("../middleware/validate");
const { CreateTeamSchema } = require("../types/schemas");

router.use(authenticate);

router.get("/", teamController.list);
router.get("/:id", teamController.get);
router.post("/", validate(CreateTeamSchema), teamController.create);
router.post("/:id/join", teamController.join);

module.exports = router;
