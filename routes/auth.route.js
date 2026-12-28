// Importing the essentials
const express = require("express");
const router = express.Router();

const authSecurity = require("../security/auth.security");
// API routes
router.post("/api/auth/register", authSecurity.registerApi);
router.post("/api/auth/login", authSecurity.loginApi);

// Exporting the essentials
module.exports = router;