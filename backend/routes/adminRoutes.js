const express = require("express");

const router = express.Router();

const {
    getDashboardStats,
    getAllUsers,
    getAllDrivers,
    getAllRides,
    getAllLuggage
} = require("../controllers/adminController");

router.get(
    "/dashboard",
    getDashboardStats
);
router.get(
    "/users", 
    getAllUsers
);
router.get(
    "/drivers", 
    getAllDrivers
);

router.get(
    "/rides",
    getAllRides
);

router.get(
    "/luggage",
    getAllLuggage
);

module.exports = router;