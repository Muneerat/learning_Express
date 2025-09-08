import express from 'express';
import {userRoute, baseRoute, postRoute } from "./routes"
import commentRoute from './routes/comment.route';

const app =  express();
const port = 5001

// Middleware to parse JSON request bodies
app.use(express.json());

app.use("/", baseRoute)
app.use("/users", userRoute)
app.use("/posts", postRoute)
app.use("/comments", commentRoute)


app.listen(port, () =>{
    console.log(`Server is running on port ${port}`)
})