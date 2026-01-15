import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import auth from "./middleware/auth.js";
import authroutes from "./routes/auth.js"

dotenv.config(); 

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authroutes);

const testConnection = async () => {
    try {
      console.log("Connecting to DB:", process.env.DB_NAME);
      const test = await pool.query("SELECT * FROM tasks LIMIT 1");
      console.log("Tasks table exists! Sample row:", test.rows);
    } catch (err) {
      console.error("❌ ERROR DEBUGGING DB:", err.message);
    }
  };
  testConnection();

app.post("/api/auth/register", async(req,res) =>{
  try{
    const {username, email, password} = req.body;

    if(!username || !email || !password){
      return res.status(400).json({message : "All fields required"});
    }

    const hashpass = await bcrypt.hash(password,10);

    const result = await pool.query(
      `INSERT INTO users (username, email, password)
      VALUES ($1, $2, $3)
      RETURNING id, username, email`,
      [username,email, hashpass]
    );

    const user = result.rows[0];

    const token = jwt.sign(
      {id: user.id},
      process.env.JWT_SECRET,
      {expiresIn: "7d"}
    );

    res.json({token,user});
  }
  catch(err){
    return res.status(500).json({message: err.message});
  }
   

});


app.post("/api/auth/login", async (req,res) =>{
  try{
    const {email, password} = req.body;

    if(!email || !password) {
       res.status(400).json({message: "Email and password required"});
    }

    const result = await pool.query(
      `select * from users where email = $1`,
      [email]
    );

    if(result.rows.length === 0){
      res.status(401).json({message: "invalid credentials"});
    };

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
      res.status(401).json({message: "invalid credentials"});
    }

    const token = jwt.sign(
      {id: user.id},
      process.env.JWT_SECRET,
      {expiresIn: "7d"}
    );

    res.json({
      token,
      user:{
        id: user.id,
        email: user.email,
        username: user.username
      }
    });
  }
  catch(err){
    res.status(500).json({error: err.message});
  }
} )

app.get("/api/tasks",auth, async (req, res) => {
    try {
      const userID = req.user.id;
      const result = await pool.query("SELECT * FROM tasks where user_id = $1 ORDER BY id ASC",[userID]);
      const _name = await pool.query("select username from users where id = $1",[userID]);
      console.log("DB RESULT:", result.rows);
      res.json({
        tasks: result.rows,
        username: _name.rows[0].username
      });
    } catch (err) {
      console.log("ERROR:", err.message);
      res.status(500).json({ error: err.message });
    }
  });
  

app.post("/api/tasks",auth, async (req,res) =>{
    try{
        const {title} = req.body;
        const userID = req.user.id;
        const result = await pool.query(
            "insert into tasks (title,user_id) values ($1,$2) returning *",
            [title,userID]

        );
        res.json(result.rows[0]);
    }catch(err){
        res.status(500).json({errro: err.message});
    }
});

app.put("/api/tasks/:id/toggle",auth, async(req,res) =>{
    try {
        const {id} = req.params;
        const userID = req.user.id;
        const result = await pool.query(
            "update tasks set completed = not completed where id = $1 and user_id = $2 returning *",
            [id,userID]
        );
        res.json(result.rows[0]);
    }catch(err){
        res.status(500).json({error: err.message});
    }
});

app.delete("/api/tasks/:id",auth, async (req,res) =>{
    try{
        const {id} = req.params;
        const userID = req.user.id;
        await pool.query("delete from tasks where id =$1 and user_id = $2", [id,userID]);
        res.json({ message: "Task deleted"});
    }catch (err) {
        res.status(500).json({error: err.message});
    }
});

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`server running on port ${PORT}`));





