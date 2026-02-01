const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
const app = express();
const bcrypt = require("bcryptjs");
const { generateToken } = require("./utils/generateToken");
const { authenticate } = require("./middlware/auth");
const { errorHandler } = require("./middlware/ErrorHandler");

const PORT = 3001;

app.use(express.json());
app.use(cors());

const dbConfig = {
  host: "localhost",
  user: "root",
  database: "myapp",
  password: "",
  waitForConnection: true,
  connectionLimit: 10,
  queueLimit: 0,
};

let connectionPool;

async function initDb() {
  try {
    connectionPool = await mysql.createPool(dbConfig);
    console.log("connected to my sql");

    await connectionPool.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        age INT DEFAULT 18,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
      `);
    console.log("users table ready!");
  } catch (err) {
    console.error("mysql connection error", err);
    process.exit(1);
  }
}

//helper function
async function query(sql, params) {
  const [rows] = await connectionPool.execute(sql, params);
  return rows;
}

app.get("/api/users", async (req, res) => {
  try {
    const users = await query("SELECT * FROM users");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "failed to fetch users" });
  }
});

app.post("/api/users", async (req, res) => {
  const { name, email, password, age = 18 } = req.body;

  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ err: "name ,email and password are required" });
  }
  try {
    //hash the password
    const hashedPassword = await bcrypt.hash(password, 12);
    const result = await query(
      "INSERT INTO users(name,email,password,age) VALUES(?,?,?,?)",
      [name, email, hashedPassword, age]
    );
    const newUser = {
      id: result.insertId,
      name,
      email,
      age,
    };
    res.status(201).json(newUser);
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      res.status(400).json({ err: "email already exist" });
    }
    res.status(500).json({ err: err.message });
  }
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ err: "email and password are required" });
  }

  try {
    const users = await query("SELECT * FROM users WHERE email=?", [email]);
    if (users.length === 0) {
      return res.status(401).json({ err: "Invalid email or password" });
    }
    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ err: "invalid email or password" });
    }

    const token = generateToken(user.id);
    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        age: user.age,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/users/:id", async (req, res) => {
  try {
    const users = await query("SELECT * FROM users WHERE id=?", [
      req.params.id,
    ]);
    if (users.length === 0) {
      res.status(404).json({ err: "user not found" });
    }
    res.json(users[0]);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

app.put("/api/users/:id", async (req, res) => {
  const { name, email, age } = req.body;
  if (!name || !email || age === undefined) {
    return res.status(400).json({
      error: "PUT requires name, email, and age (full update)",
    });
  }
  try {
    const result = await query(
      "UPDATE users SET name=?,email=?,age=? WHERE id=?",
      [name, email, age, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ err: "user not found" });
    }
    const updatedUser = await query("SELECT * FROM users WHERE id=?", [
      req.params.id,
    ]);
    return res.json(updatedUser[0]);
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ err: "email already exist" });
    }
    return res.status(500).json({ err: err.message });
  }
});

app.delete("/api/users/:id", authenticate, async (req, res) => {
  try {
    const result = await query("DELETE FROM users WHERE id=?", [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ err: "user not found" });
    }
    return res.json({ message: "user deleted successfully" });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

app.use((req, res) => {
  res.send("page not found");
});
app.use(errorHandler);
initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`mysql is running on http://localhost:${PORT}`);
  });
});
