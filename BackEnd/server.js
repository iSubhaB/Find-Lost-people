const express= require('express')
const cors= require("cors")
const route= require("./Router/route")

const app= express();
const port= 8000;

app.use(cors());
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use("/Document",express.static("Document"))

app.use("/lost",route)


app.listen(port,()=>{
    console.log(`Server running on port ${port}`);
})