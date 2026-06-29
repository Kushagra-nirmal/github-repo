const mongoose = require("mongoose")

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        requird: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    city: {
        type: String,
        defautl: "Gorakhpur"
    },
    age: {
        type: Number
    }
},
    {
        timestamps: true
    });


module.exports = mongoose.model("Student",studentSchema);