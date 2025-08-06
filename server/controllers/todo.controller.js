import Todo from "../models/todo.model.js";

export const createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newTodo = await Todo.create({ title, description });
    newTodo.save();
    res
      .status(201)
      .json({ message: "Todo created successfully", todo: newTodo });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const getTodo = async (req, res) => {
  try {
    const todos = await Todo.find({});
    res
      .status(200)
      .json({
        message: "Todos fetched successfully",
        todos: todos.length === 0 ? [] : todos,
      });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const todoId = req.params.todoId;
    const { title } = req.body;
    const todo = await Todo.findByIdAndUpdate(todoId, {title}, { new: true });
    await todo.save();
    return res
      .status(200)
      .json({ message: "Todo updated successfully", todo: todo });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const deleteTodo = async(req,res) =>{
   try {
     const todoId = req.params.todoId;
     const todo = await Todo.findByIdAndDelete(todoId);
     return res
       .status(200)
       .json({ message: "Todo deleted successfully", todo: todo });
   } catch (error) {
     console.log(error);
     res.status(500).json({ message: "Something went wrong" });
   }
}
