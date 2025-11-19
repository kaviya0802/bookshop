const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const bookRoutes = require("./routes/books");
const authRoutes = require("./routes/auth_users");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/books", bookRoutes);
app.use("/auth", authRoutes);

app.get("/test", (req, res) => {
    res.send("Server is working!");
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
