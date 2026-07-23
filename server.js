const express = require("express");
const crypto = require("crypto");
const path = require("path");
const db = require("./dataBase");
const app = express();
const PORT = 3000;

app.use(express.static(__dirname));
app.use(express.json());
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "./html/index.html"));
});

db.run(
    `
    CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(30),
    email VARCHAR(100),
    role VARCHAR(20),
    phone VARCHAR(20),
    password VARCHAR(100),
    hasFarm BOOLEAN,
    status BOOLEAN

)
`,
    (err) => {
        if (err) {
            console.log(err.message);
            return;
        }
        console.log("Tabela users criada");
    },
);

db.run(
    `
    CREATE TABLE IF NOT EXISTS farms(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(30),
    user_id INTERGER
    )
    `,
    (err) => {
        if (err) {
            console.log(err.message);
            return;
        }
        console.log("Tabela farms criada");
    },
);

db.run(
    `CREATE TABLE IF NOT EXISTS plots(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(30),
    area INTEGER,
    farm_id INTEGER
    )
    `,
    (err) => {
        if (err) {
            console.log(err.message);
            return;
        }
        console.log("Tabela plots criada");
    },
);
app.post("/cadastro", (req, res) => {
    let hash = crypto
        .createHash("sha256")
        .update(req.body.password)
        .digest("hex");
    db.get(
        `SELECT * FROM users WHERE email=?`,
        [req.body.email],
        (err, row) => {
            if (row) {
                res.json({
                    encontrado: true,
                });
            } else {
                res.json({
                    encontrado: false,
                });
                db.run(
                    `
        INSERT INTO users(name, email,role,phone,password, hasFarm, status) 
        VALUES(?,?,?,?,?,?,?)`,
                    [
                        req.body.name,
                        req.body.email,
                        "admin",
                        req.body.phone,
                        hash,
                        false,
                        false,
                    ],
                    (err) => {
                        if (err) {
                            console.log(err.message);
                            return;
                        }
                        console.log(`Usuario ${req.body.name} Cadastrado`);
                    },
                );
            }
        },
    );
});

app.post("/login", (req, res) => {
    let hash = crypto
        .createHash("sha256")
        .update(req.body.password)
        .digest("hex");
    db.get(
        `
        SELECT * FROM users
        WHERE email =? AND password=?
        `,
        [req.body.email, hash],
        (err, row) => {
            if (err) {
                console.log(err.message);
                return;
            }
            if (!row) {
                console.log("Dados não encontrados");
                res.json({
                    success: false,
                });
            } else {
                res.json({
                    success: true,
                    id: row.id,
                    user: row.name,
                    email: row.email,
                    role: row.role,
                    phone: row.phone,
                    hasFarm: row.hasFarm,
                });
            }
        },
    );
});

app.post("/farms", (req, res) => {
    db.get(
        `SELECT * FROM farms
    WHERE user_id=?
    `,
        [req.body.userId],
        (err, row) => {
            if (row) {
                res.json({
                    line: false,
                });
                console.log("usuario ja possui fazenda");
            } else {
                res.json({
                    success: false,
                });
                db.run(
                    `
     INSERT INTO farms (name,user_id) 
     VALUES(?,?)
        `,
                    [req.body.name, req.body.userId],
                    (err) => {
                        if (err) {
                            console.log(err.message);
                            return;
                        }
                        console.log(`Fazenda ${req.body.name} Cadastrada`);
                    },
                );
                db.run(
                    `UPDATE users
                        SET hasFarm=?
                        WHERE id=? 
                        `,
                    [true, req.body.userId],
                    (err) => {
                        if (err) {
                            console.log(err.message);
                            return;
                        }
                        console.log(`Usuario ${req.body.userId} atualizado`);
                    },
                );
            }
        },
    );
});

app.post("/consult", (req, res) => {
    db.get(
        `SELECT * FROM farms
        WHERE user_id=?
        `,
        [req.body.user],
        (err, row) => {
            if (!row) {
                console.log(err.message);
                res.json({
                    encontrado: false,
                });
            } else {
                console.log(row.name);
                res.json({
                    encontrado: true,
                    nameFarm: row.name,
                });
            }
        },
    );
});

app.post("/plots", (req, res) => {
    db.get(
        `SELECT*FROM farms
        WHERE user_id=?
        `,
        [req.body.user],
        (err, row) => {
            if (err) {
                console.log(err.message);
            } else {
                const idFarm = row.id;

                (db.run(
                    `INSERT INTO plots(name, area, farm_id)
            VALUES(?,?,?)
            `,
                    [req.body.nome, req.body.area, idFarm],
                ),
                    (err) => {
                        if (err) {
                            res.json({ cadastrado: false });
                            console.log(req.body.name, req.body.area, idFarm);

                            console.log(err.message);
                            return;
                        } else {
                            res.json({ cadastrado: true });
                        }
                    });
            }
        },
    );
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
