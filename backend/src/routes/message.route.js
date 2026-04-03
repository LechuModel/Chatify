import express from "express";

const messageRoutes = express.Router();

messageRoutes.get("/send", (req, res) => {
    res.send("message send endpoint")
})

export default messageRoutes