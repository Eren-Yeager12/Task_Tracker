import express from "express";
import auth from "../middleware/auth.js";
import pool from "../db.js";

const router = express.Router();

router.get("/me", auth, async (req,res) => {
    try{
        const userId = req.user.id;

        const result = await pool.query(
            "select id,username,email from users where id = $1",
            [userId]
        );
        res.json(result.rows[0]);

    }
    catch(err){
        res.status(500).json({message: "Server error"});
    }
});

export default router;