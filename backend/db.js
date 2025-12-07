import mysql from "mysql";

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "crud"
});

db.connect((err) => {
    if (err) {
        console.log("❌ DB is NOT connected:", err);
        return;
    }
    console.log("✅ DB is CONNECTED successfully!");
});

export default db;
