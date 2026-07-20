const express = require("express");
const router = express.Router();
const multer = require("multer");

const LevelController = require("./level.controller");

var checkAccessWithKey = require("../../checkAccess");

const { storage } = require("../../util/multer");
const upload = multer({ storage });

const { checkPermission, MODULES } = require("../middleware/checkPermission.middleware");
const AdminMiddleware = require("../middleware/admin.middleware");

// router.use(checkAccessWithSecretKey());

// get level
router.get("/", checkAccessWithKey(), LevelController.index);

// create level
router.post("/", checkAccessWithKey(), AdminMiddleware, checkPermission(MODULES.LEVEL), upload.single("image"), LevelController.store);

// update level
router.patch("/:levelId", checkAccessWithKey(), AdminMiddleware, checkPermission(MODULES.LEVEL), upload.single("image"), LevelController.update);

// update accessible function of level
router.patch("/", checkAccessWithKey(), LevelController.updateAccessibleFunction);

// delete level
router.delete("/:levelId", checkAccessWithKey(), AdminMiddleware, checkPermission(MODULES.LEVEL), LevelController.destroy);

// get level dropdown
router.get("/getLevelDropDown", checkAccessWithKey(), AdminMiddleware, LevelController.getLevelDropDown);

module.exports = router;
