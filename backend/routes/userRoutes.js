const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser,
    getUserRideHistory,
    getUserLuggageHistory
} = require("../controllers/userController");

router.post(
    "/register",
    registerUser
);

router.post(
    "/login",
    loginUser
);

router.get(
    "/rides/:userId",
    getUserRideHistory
);

router.get(
    "/luggage/:userId",
    getUserLuggageHistory
);

module.exports = router;