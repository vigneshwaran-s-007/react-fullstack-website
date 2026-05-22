const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Vignesh@@7",
  database: "react_website"
});

db.connect((err) => {

  if (err) {
    console.log("Database Error", err);
  } else {
    console.log("MySQL Connected");
  }

});

module.exports = db;