
import express from 'express'
import 'dotenv/config'
import userRouter from './routes/userRoute.js'
const app = express()
const port = process.env.PORT || 5500

app.use(express.json())


//^routes
app.use('/api/users',userRouter)

app.listen(port, () => {
    console.log("server connected");
})