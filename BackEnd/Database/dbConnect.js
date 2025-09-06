const mongoose= require("mongoose")

async function dbConnect(){
    try {
        mongoose.connect('mongodb://127.0.0.1:27017/missing_person');
        console.log("Connected to database");
    } catch (error) {
        console.log(error);
    }
} 

dbConnect()

module.exports= mongoose;