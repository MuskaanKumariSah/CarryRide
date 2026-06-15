const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        db.get(
            "SELECT * FROM users WHERE email = ?",
            [email],
            async (err, user) => {

                if (err) {
                    return res.status(500).json({
                        message: "Database error"
                    });
                }

                if (user) {
                    return res.status(400).json({
                        message: "Email already exists"
                    });
                }

                const hashedPassword =
                    await bcrypt.hash(password, 10);

                db.run(
                    `INSERT INTO users
                    (name,email,password)
                    VALUES (?,?,?)`,
                    [name, email, hashedPassword],
                    function (err) {

                        if (err) {
                            return res.status(500).json({
                                message: "Failed to register user"
                            });
                        }

                        res.status(201).json({
                            message: "User registered successfully",
                            userId: this.lastID
                        });
                    }
                );
            }
        );

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
};

const loginUser = (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password required"
        });
    }

    db.get(
        "SELECT * FROM users WHERE email = ?",
        [email],
        async (err, user) => {

            if (err) {
                return res.status(500).json({
                    message: "Database error"
                });
            }

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            const match =
                await bcrypt.compare(
                    password,
                    user.password
                );

            if (!match) {
                return res.status(401).json({
                    message: "Invalid password"
                });
            }

            const token = jwt.sign(
                {
                    id: user.id,
                    role: "user"
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "24h"
                }
            );

            res.json({
            message: "Login successful",
            token,
            userId: user.id,
            name: user.name
});
        }
    );
};

const getUserRideHistory = (req, res) => {

    const userId = req.params.userId;

    db.all(
        "SELECT * FROM rides WHERE user_id = ?",
        [userId],
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            res.json(rows);
        }
    );
};

const getUserLuggageHistory = (req, res) => {

    const userId = req.params.userId;

    db.all(
        "SELECT * FROM luggage_bookings WHERE user_id = ?",
        [userId],
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            res.json(rows);
        }
    );
};

module.exports = {
    registerUser,
    loginUser,
    getUserRideHistory,
    getUserLuggageHistory
};