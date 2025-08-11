import express from "express"
import { PORT } from "./config/index.config.js"
import { apiRoutes } from "./routes/index.route.js"

const app=express()

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

app.use("/api",apiRoutes)


app.listen(PORT,()=>{
    console.log("Server is listening on port ",PORT)
})