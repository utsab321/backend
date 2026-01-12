const mongoose = require('mongoose')
mongoose.connect(process.env.DATABASE_LOCAL)
.then(()=>{
    console.log("Database connected successfully")
})

 .catch((error)=>{
        console.error("Error")

    })

