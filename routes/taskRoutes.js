const express = require("express")
const router = express.Router();

const { addTasks, getTasks, updateTask, deleteTask } = require("../controllers/taskController")

router.get('/', getTasks);
router.post('/', addTasks);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

module.exports = router;