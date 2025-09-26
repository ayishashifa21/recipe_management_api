const Task = require('../models/Schema');

const addTasks = async (req, res) => {
    try {
        const task = new Task(req.body);
        const newTask = task.save();
        res.status(201).json(newTask);
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const getTasks = async (req, res) => {
    try {
        const readTasks = await Task.find()
        res.status(200).json(readTasks)
    }
    catch (error) {
        res.status(500).json("Error")

    }
}

const updateTask = async (req, res) => {
    try {
        const updatedTask = awaitTask.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(500).json("Error");
    }
}

const deleteTask = async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id); 
        res.status(200).json("deleted successfully");
    } catch (error) {
        res.status(500).json("Error");
    }
}

module.exports = {addTasks, getTasks, updateTask, deleteTask};