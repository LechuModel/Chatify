import express from "express";

const router = express.Router()

router.get("/signup", (req, res) => {
    res.send("Signup enpoint");
})

export default router