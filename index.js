import express from "express";
import mongoose from "mongoose";
import studentRouter from "./roots/studentRouter.js";
//hiiiiiiiiitest 1
const app = express();
app.use(express.json());

const mongoURI = "mongodb+srv://admin:1234@cluster0.jvz4vlu.mongodb.net/?appName=Cluster0";

mongoose.connect(mongoURI)
    .then(() => {
        console.log("connected to mongoDB");
    })
    .catch(err => console.log(err));

app.use("/students", studentRouter);

app.listen(3000, () => {
    console.log("server running on port 3000");
});