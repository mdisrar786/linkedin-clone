import express from 'express';
import isAuth from '../middleware/isAuth.js';
import { getCurrentUser } from '../controller/user.controller.js'; // Make sure this path is correct

const userRouter = express.Router();

userRouter.get('/currentuser', isAuth, getCurrentUser);

export default userRouter;
