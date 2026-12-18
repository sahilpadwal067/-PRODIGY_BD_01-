
import { randomUUID } from "node:crypto";
import users from "../data/users.js";

const userController = {

    createUser(req, res) {
        const { name, email, age } = req.body || {};

        if (!name || !email || age === undefined) {
            return res.status(400).json({
                message: "Name, email and age are required"
            });
        }

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Name must be a valid string"
            });
        }

        if (typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                message: "Please provide a valid email"
            });
        }

        if (typeof age !== "number" ||
            !Number.isInteger(age) || age <= 0) {
            return res.status(400).json({
                message: "Age must be a positive integer"
            });
        }

        const emailExists = users.some(
            user => user.email.toLowerCase() === email.trim().toLowerCase()
        );

        if (emailExists) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        const newUser = {
            id: randomUUID(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            age
        };

        users.push(newUser);

        return res.status(201).json({
            message: "User created successfully",
            data: newUser
        });
    },

    getAllUsers(req, res) {
        return res.status(200).json({
            count: users.length,
            data: users
        });
    },

    getUserById(req, res) {
        const { id } = req.params;

        const user = users.find(user => user.id === id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            data: user
        });
    },

    updateUser(req, res) {
        const { id } = req.params;
        const { name, email, age } = req.body || {};
        const user = users.find(user => user.id === id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (name === undefined &&
            email === undefined &&
            age === undefined) {
            return res.status(400).json({
                message: "Provide at least one field to update"
            });
        }

        if (name !== undefined &&
            (typeof name !== "string" || !name.trim())) {
            return res.status(400).json({
                message: "Invalid name"
            });
        }

        if (email !== undefined &&
            (typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))) {
            return res.status(400).json({
                message: "Invalid email"
            });
        }

        if (age !== undefined &&
            (typeof age !== "number" ||
            !Number.isInteger(age) || age <= 0)) {
            return res.status(400).json({
                message: "Age must be a positive integer"
            });
        }

        if (email !== undefined) {
            const emailExists = users.some(
                existingUser =>
                    existingUser.id !== id &&
                    existingUser.email.toLowerCase() === email.trim().toLowerCase()
            );

            if (emailExists) {
                return res.status(409).json({
                    message: "Email already exists"
                });
            }
        }

        if (name !== undefined) user.name = name.trim();
        if (email !== undefined) user.email = email.trim().toLowerCase();
        if (age !== undefined) user.age = age;

        return res.status(200).json({
            message: "User updated successfully",
            data: user
        });
    },

    deleteUser(req, res) {
        const { id } = req.params;

        const index = users.findIndex(user => user.id === id);

        if (index === -1) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const deletedUser = users.splice(index, 1);

        return res.status(200).json({
            message: "User deleted successfully",
            data: deletedUser[0]
        });
    }

};

export default userController;
