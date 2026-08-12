const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json");
const { error } = require("console");

const app = express();
const PORT = 8000;

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use((req, res, next) => {
    fs.appendFile("log.txt", `\n${Date.now()}: ${req.method}: ${req.path}\n`, (err, data) => {
        next()
    })

})
// Routes
app.get("/users", (req, res) => {
    const html = `
        <ul>
            ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
        </ul>
    `;

    res.send(html);
});

app.get("/api/users", (req, res) => {
    res.setHeader("X-myName","abubakar mustafa")   //custom header 
    //Always add to -X in custom header
    return res.json(users);
});

app
    .route("/api/users/:id")
    .get((req, res) => {
        const id = Number(req.params.id);
        const user = users.find((user) => user.id === id);
        if(!user) return res.status(404).json({error:"user not found"})
        return res.json(user);
    })
    .patch((req, res) => {
        // Edit user with ID
        return res.json({ status: "Pending" });
    })
    .delete((req, res) => {
        // Delete user with ID
        return res.json({ status: "Pending" });
    });

app.post("/api/users", (req, res) => {
    const body = req.body;
if (!body|| !body.first_name ||!body.last_name ||!body.email||!body.gender ||!body.Job_tittle) {
    return res.status(400).json({msg:"All field are require..."})
}
    const newUser = {
        ...body,
        id: users.length + 1
    };

    users.push(newUser);

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
        if (err) {
            return res.status(500).json({ status: "Error" });
        }

        return res.status(201).json({
            status: "Success",
            id: newUser.id
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server started at PORT:${PORT}`);
});