const express = require("express");
const {logReqRes} = require ("./middleware")
const { connectMongoDb } = require ("./connection")
const uesrRouter=require("./routes/user")

const app = express();
const PORT = 8000;

//connection
connectMongoDb("mongodb+srv://abubakardev2119_db_user:abubakar2119@cluster0.c35kzyg.mongodb.net/Project1")
.then(()=> console.log("MongoDB Connectd"))

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(logReqRes("log.txt"))
app.use("/api/users",uesrRouter)

app.listen(PORT, () => {
    console.log(`Server started at PORT:${PORT}`);
});