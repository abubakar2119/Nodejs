const User = require("../models/user")

async function handleGetAllUesrs(req,res) {
    const allDbUser = await User.find({})
    res.setHeader("X-myName", "abubakar mustafa")   
    return res.json(allDbUser);
}

async function handleGetUserById(req,res) {
    const user = await User.findById(req.params.id)
        if (!user) return res.status(404).json({ error: "user not found" })
        return res.json(user);
}
async function handleUpdateUserById(req,res) {
    await User.findByIdAndUpdate(req.params.id ,{last_name:"Changed"})
        return res.json({ status: "success" });
}
async function handleDeleteUserById(req,res) {
   await User.findByIdAndDelete(req.params.id)
        return res.json({ status: "success" });
}

async function handelCreateNewUser(req,res) {
     const body = req.body;
    if (!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.Job_tittle) {
        return res.status(400).json({ msg: "All field are require..." })
    }
    const result = await User.create({
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        gender: body.gender,
        Job_tittle: body.Job_tittle,
    })

    console.log("result", result);

    return res.status(201).json({
        msg: "success",
        user: result
    });
}


module.exports = {
    handleGetAllUesrs,
    handleGetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handelCreateNewUser,
}