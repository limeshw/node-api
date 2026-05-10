import express from "express";

import User from "../models/User.js";

const router = express.Router();


// ================= CREATE API =================

router.post("/users", async (req, res) => {

    try {

        const user = new User(req.body);

        const savedUser = await user.save();

        res.status(201).json(savedUser);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// ================= READ API =================

router.get("/users", async (req, res) => {

    try {

        const users = await User.find();

        res.json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// ================= UPDATE API =================

router.put("/users/:id", async (req, res) => {

    try {

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedUser);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// ================= DELETE API =================

router.delete("/users/:id", async (req, res) => {

    try {

        await User.findByIdAndDelete(req.params.id);

        res.json({
            message: "User Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});

export default router;