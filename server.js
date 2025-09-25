//express
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

//create an instance of the express application
const app = express();
app.use(express.json());
app.use(cors());

//define the port number for our server
const port = 8000;

//connect to MongoDB
mongoose.connect('mongodb://localhost:27017/todo-app')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));

//create a schema for todo items
const todoSchema = new mongoose.Schema({
    title: {
        required: true,
        type: String
    },
    description: String
});

//create a model for todo items
const Todo = mongoose.model('Todo', todoSchema);


//create a new todo item
app.post('/todos', async (req, res) => {
    const { title, description } = req.body;
    try {
        const newTodo = new Todo({ title, description });
        await newTodo.save();
        res.status(201).json(newTodo);
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message });
    }
});

//get all todo items
app.get('/todos', async (req, res) => {
    try {
        const todos = await Todo.find();
        res.json(todos);

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message });
    }
});

//update a todo item
app.put('/todos/:id', async (req, res) => {
    try {
        const { title, description } = req.body;
        const id = req.params.id;
        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            { title, description },
            { new: true }
        );
        if (!updatedTodo) {
            return res.status(404).json({ message: 'Todo item not found' });
        }
        res.json(updatedTodo);
    } catch (error) {
         console.log(error)
        res.status(500).json({ message: error.message });
    }
});

//delete a todo item
app.delete('/todos/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const deletedTodo = await Todo.findByIdAndDelete(id);
        res.status(204).end();
        if (!deletedTodo) {
            return res.status(404).json({ message: 'Todo item not found' });
        }
        res.json({ message: 'Todo item deleted successfully' });
    } catch (error) {
            console.log(error)      
        res.status(500).json({ message: error.message });
    }
});





//start server
app.listen(port, () => {
    console.log("Server is listening to port" + port);
});
