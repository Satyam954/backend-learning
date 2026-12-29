import userRoute from "./user.route.js";
import productRoute from "./product.route.js";
import paymentRouter from "./payment.route.js";
import express from "express";

const v1Api = express.Router();

// route mounting
v1Api.use("/users", userRoute);
v1Api.use("/products",productRoute);
v1Api.use("/payments", paymentRouter);

export default v1Api;
 