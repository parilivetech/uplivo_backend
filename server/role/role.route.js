const express = require("express");
const router = express.Router();

const roleCtrl = require("./role.controller");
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

// Create Role
router.post("/addRole", AdminMiddleware, adminOnly, roleCtrl.addRole);

// Update Role
router.patch("/editRole", AdminMiddleware, adminOnly, roleCtrl.editRole);

// Get All Roles
router.get("/retrieveRoles", AdminMiddleware, adminOnly, roleCtrl.retrieveRoles);

// Delete Role
router.delete("/dropRole", AdminMiddleware, adminOnly, roleCtrl.dropRole);

// Get All Roles ( When Create Staff )
router.get("/availableRoles", AdminMiddleware, adminOnly, roleCtrl.availableRoles);

// Toggle Role Active Status
router.patch("/switchStatus", AdminMiddleware, adminOnly, roleCtrl.switchStatus);

module.exports = router;
