const express= require('express')
require('dotenv').config()
require('./Database/connection')
const testRouter= require('./routes/testRoutes')
const CategoryRouter= require('./routes/categoryRoutes')
const ProductRouter= require('./routes/productRoutes')
const UserRouter = require('./routes/userRoutes')
const OrderRouter= require('./routes/orderRoute')
const PaymentRouter = require('./routes/PaymentRoute')
const morgan = require('morgan')
const cors = require('cors')
const app=express()
const port=process.env.PORT
app.use(express.json())
app.use(morgan('dev'))
app.use(cors())
// app.get('/hello',(request,response)=>{
//     response.send('Hello,World!')
// })
// app.get('/hello1',function(request,response){
//     response.send("Hello there")
// })
app.use(testRouter)
app.use(CategoryRouter)
// app.use(ProductRouter)
app.use('/api',ProductRouter)
app.use('/api',UserRouter)
app.use('/api',OrderRouter)
app.use('/api',PaymentRouter)

app.use('/api/public/uploads',express.static('public/uploads'))
// app.use('/api',CategoryRouter)

app.listen(port,()=>{
    console.log('Application started succesfully ')
}
)