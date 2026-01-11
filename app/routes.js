const express = require("express");
const authMiddleware = require("./middleware/auth");
const AuthController = require("./controllers/AuthController");
const CustomerController = require("./controllers/CustomerController");
const CaseController = require("./controllers/CaseController");

const router = express.Router();

// Auth
router.post("/register", AuthController.register);
router.post("/login", AuthController.login);

// Customers
router.post("/customers", authMiddleware, CustomerController.createCustomer);
router.get("/customers", authMiddleware, CustomerController.getCustomers);

// Cases
router.post("/cases", authMiddleware, CaseController.createCase);
router.put("/cases/:id", authMiddleware, CaseController.updateCase);

module.exports = router;
