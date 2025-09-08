import express from 'express';
import { createUser, deleteUser, getSingleUser, getUser, updateUser } from '../controllers/users.controllers';

const userRoute  =  express().router;



userRoute.get("/", getUser);
userRoute.post("/", createUser)
userRoute.get("/:id", getSingleUser)
userRoute.put("/:id", updateUser)
userRoute.delete("/:id", deleteUser)

export default userRoute;