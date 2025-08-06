import { Router } from "express";
import { createTodo, deleteTodo, getTodo, updateTodo } from "../controllers/todo.controller.js";
import isAuthenticated from "../middleware/auth.middleware.js";

const router = Router();

router.post('/createTodo',isAuthenticated,createTodo);
router.get('/getTodo',getTodo);
router.put('/:todoId',isAuthenticated,updateTodo);  
router.delete('/deleteTodo/:todoId',isAuthenticated,deleteTodo); 
  
export default router