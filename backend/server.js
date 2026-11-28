const express = require("express")
const cors = require("cors")
const app = express()
app.use(cors())
app.use(express.json())
app.get("/api/get",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"ok Success"
    })

})
app.listen(5001,()=> {
    console.log("Server is Running on 5001")
})