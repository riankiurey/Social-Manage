import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "teste_db"
});

app.post("/cadastro", (req, res) => {
    const { nome, email, senha, cargo } = req.body;

    db.query("SELECT * FROM usuarios WHERE email = ?", [email], (err, results) => {
        if (err) return res.status(500).json({ erro: err.message });

        if (results.length > 0) {
            return res.json({ sucesso: false, msg: "Usuário já cadastrado!" });
        }

        db.query("INSERT INTO usuarios (nome, email, senha, cargo) VALUES (?, ?, ?, ?)", 
            [nome, email, senha, cargo], 
            (err2) => {
                if (err2) return res.status(500).json({ erro: err2.message });
                res.json({ sucesso: true, msg: "Usuário cadastrado com sucesso!" });
            }
        );
    });
});

app.listen(3006, () => console.log("Servidor rodando em http://localhost:3006"));
