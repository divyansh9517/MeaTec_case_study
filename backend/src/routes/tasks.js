"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const server_js_1 = require("../server.js");
const auth_js_1 = __importDefault(require("../middleware/auth.js"));
const router = (0, express_1.Router)();
// Get tasks for logged-in user
router.get('/', auth_js_1.default, async (req, res) => {
    try {
        const tasks = await server_js_1.prisma.task.findMany({
            where: { userId: req.userId },
        });
        res.json(tasks);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});
// Create a new task
router.post('/', auth_js_1.default, async (req, res) => {
    try {
        const { title, description, status } = req.body;
        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }
        const task = await server_js_1.prisma.task.create({
            data: {
                title,
                description,
                status: status || 'pending',
                userId: req.userId,
            },
        });
        res.status(201).json(task);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});
// Update a task
router.put('/:id', auth_js_1.default, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, status } = req.body;
        const task = await server_js_1.prisma.task.findFirst({
            where: { id: id, userId: req.userId },
        });
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        const updatedTask = await server_js_1.prisma.task.update({
            where: { id: id },
            data: { title, description, status },
        });
        res.json(updatedTask);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});
// Delete a task
router.delete('/:id', auth_js_1.default, async (req, res) => {
    try {
        const { id } = req.params;
        const task = await server_js_1.prisma.task.findFirst({
            where: { id: id, userId: req.userId },
        });
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        await server_js_1.prisma.task.delete({ where: { id: id } });
        res.json({ message: 'Task deleted' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});
exports.default = router;
//# sourceMappingURL=tasks.js.map