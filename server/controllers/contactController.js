const db = require("../config/db");

exports.saveContact = (req, res) => {

  const { name, email, message } = req.body;

  db.query(
    "INSERT INTO contacts(name,email,message) VALUES(?,?,?)",
    [name, email, message],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Contact Saved"
      });

    }
  );
};