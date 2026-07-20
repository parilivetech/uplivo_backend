//express
const express = require("express");
const route = express.Router();

const checkAccessWithSecretKey = require("../../checkAccess");
const multer = require("multer");
const { storage } = require("../../util/multer");
const upload = multer({ storage });

const { checkPermission, MODULES } = require("../middleware/checkPermission.middleware");
const AdminMiddleware = require("../middleware/admin.middleware");

//controller
const languageController = require("./language.controller");

route.use(checkAccessWithSecretKey());

// create Language
route.post("/create", AdminMiddleware, checkPermission(MODULES.LANGUAGE), upload.single("languageIcon"), languageController.create);

// get all languages
route.get("/getAll", AdminMiddleware, checkPermission(MODULES.LANGUAGE), languageController.getAll);

// get single Lnaguage
route.get("/get", AdminMiddleware, checkPermission(MODULES.LANGUAGE), languageController.get);

// update Language
route.patch("/update", AdminMiddleware, checkPermission(MODULES.LANGUAGE), upload.single("languageIcon"), languageController.update);

// toggle isActive and isDefault switch
route.patch("/toggle", AdminMiddleware, checkPermission(MODULES.LANGUAGE), languageController.toggle);

// delete Language and its Translations
route.delete("/delete", AdminMiddleware, checkPermission(MODULES.LANGUAGE), languageController.delete);

module.exports = route;
