import express from "express"
import dotenv from "dotenv"
dotenv.config();
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors"
import userRouter from "./routes/user.routes.js";
import listingRouter from "./routes/listing.routes.js";
import bookingRouter from "./routes/booking.routes.js";

let port = process.env.PORT || 5000
let app = express();

app.use(express.json())
app.use(cookieParser())
app.use(cors({
      origin:"https://airbnb-frontend-znt5.onrender.com",
      credentials:true
}))

app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)
app.use("/api/listing", listingRouter)
app.use("/api/booking", bookingRouter)

app.listen(port, ()=>{
    connectDB()
    console.log(`Server started ${port}`)
})
