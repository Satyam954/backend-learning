import express from "express";
import { UserController } from "../../controllers/index.js";
const userRoute = express.Router();
// console.log("user");

// get  one user
userRoute.get("/:id", UserController.getUser);
//  get  users
userRoute.get("/", UserController.getUser);
// create user
userRoute.post("/", UserController.createUser);

// update user
userRoute.patch("/:id", UserController.updateUser);
// delete user
userRoute.delete("/:id", UserController.deleteUser);

export default userRoute;
