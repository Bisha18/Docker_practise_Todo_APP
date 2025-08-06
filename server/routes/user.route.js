import {Router} from "express";
import { logout, register } from "../controllers/user.controller.js";
import { login } from "../controllers/user.controller.js";

const router = Router();

router.post('/register',register);
router.post('/login',login);
router.post('/logout',logout);

export default router;


