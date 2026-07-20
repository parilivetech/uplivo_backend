const express = require("express");

const localizationController = require("./translation.controller");
const checkAccessWithSecretKey = require("../../checkAccess");

const router = express.Router();
const multer = require("multer");
const { storage } = require("../../util/multer");
const upload = multer({ storage });

router.use(checkAccessWithSecretKey());

const { checkPermission, MODULES } = require("../middleware/checkPermission.middleware");
const AdminMiddleware = require("../middleware/admin.middleware");

// create Translations for languages using CSV file
router.post(
  "/upload",
  AdminMiddleware,
  checkPermission(MODULES.LANGUAGE),
  upload.single("file"),
  localizationController.upload
);

// Update specific key-value pairs for a language
router.patch("/update", AdminMiddleware, checkPermission(MODULES.LANGUAGE), localizationController.update);

// download all translations as CSV file
router.get("/download", AdminMiddleware, checkPermission(MODULES.LANGUAGE), localizationController.download);

// get single Language's translations
router.get("/get", AdminMiddleware, checkPermission(MODULES.LANGUAGE), localizationController.get);

// get single Language's translations (client)
router.get("/getSingle", localizationController.getSingle);

// get all Languages and their translations (client)
router.get("/getAll", localizationController.getAll);

// get latest version of global Language system (client)
router.get("/getLatest", localizationController.getLatest);

// get all active Languages (client)
router.get("/getActive", localizationController.getActive);


module.exports = router;