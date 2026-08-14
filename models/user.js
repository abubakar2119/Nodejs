const mongoose = require("mongoose")


const userScheme = new mongoose.Schema({
    first_name: {
        type: String,
        required: true,
    },
    last_name: {
        type: String,
        required: false,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    Job_tittle: {
        type: String
    }
},
    { timestamps: true }
)

const User = mongoose.model("User", userScheme);


module.exports=User