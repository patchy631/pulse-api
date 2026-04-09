const express = require("express");
const router = express.Router();
const activityController = require("../controllers/activityController");
const { authenticate } = require("../middleware/auth");
const { validate, validateQuery } = require("../middleware/validate");
const { CreateActivitySchema, PaginationSchema } = require("../types/schemas");

router.use(authenticate);

router.get("/", validateQuery(PaginationSchema), activityController.listByTeam);
router.get("/stats", activityController.getTeamStats);
router.get("/user/:userId", validateQuery(PaginationSchema), activityController.listByUser);
router.post("/", validate(CreateActivitySchema), activityController.create);

module.exports = router;
