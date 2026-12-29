import express from "express";

const paymentRouter = express.Router();

paymentRouter.get("/:id", (req, res) => {
  res.json({
    message: "Payent is done",
  });
});

export default paymentRouter;
1.50