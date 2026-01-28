const Todo = require("../models/Todo");

// ✅ Get all todos
exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user.id });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch todos" });
  }
};

// ✅ Create new todo
exports.createTodo = async (req, res) => {
  try {
    if (!req.body.title) {
      return res.status(400).json({ message: "Title is required ❌" });
    }

    const newTodo = new Todo({
      title: req.body.title,

      // ✅ Save todo under logged-in user
      user: req.user.id,
    });

    const savedTodo = await newTodo.save();
    res.status(201).json(savedTodo);
  } catch (error) {
    res.status(500).json({ message: "Failed to create todo" });
  }
};

// ✅ Update todo
exports.updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found ❌" });
    }

    // ✅ Check ownership
    if (todo.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed ❌" });
    }

    const updated = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update todo" });
  }
};


// ✅ Delete todo
exports.deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found ❌" });
    }

    // ✅ Check ownership
    if (todo.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed ❌" });
    }

    await Todo.findByIdAndDelete(req.params.id);

    res.json({ message: "Todo deleted ✅" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete todo" });
  }
};

