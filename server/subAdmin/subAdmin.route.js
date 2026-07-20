const express = require("express");
const router = express.Router();

const subAdminCtrl = require("./subAdmin.controller");
const AdminMiddleware = require("../middleware/admin.middleware");

const checkAccessWithSecretKey = require("../../checkAccess");

router.use(checkAccessWithSecretKey());

const adminOnly = (req, res, next) => {
  if (req.admin) return next();
  return res.status(403).json({
    status: false,
    message: "Access denied. Only the super-admin can manage roles.",
  });
};

// Create sub admin
router.post("/onboardSubAdmin", AdminMiddleware, adminOnly, subAdminCtrl.onboardSubAdmin);

// Update Sub Admin
router.patch("/refineSubAdminProfile", AdminMiddleware, adminOnly, subAdminCtrl.refineSubAdminProfile);

// Toggle Sub Admin Active Status
router.patch("/adjustSubAdminAccess", AdminMiddleware, adminOnly, subAdminCtrl.adjustSubAdminAccess);

// Delete Sub Admin
router.delete("/decommissionSubAdmin", AdminMiddleware, adminOnly, subAdminCtrl.decommissionSubAdmin);

// Get All Sub Admin
router.get("/retrieveSubAdminRegistry", AdminMiddleware, adminOnly, subAdminCtrl.retrieveSubAdminRegistry);

// Login Sub Admin
router.post("/validateSubAdminCredentials", subAdminCtrl.validateSubAdminCredentials);

module.exports = router;
