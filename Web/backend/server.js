import express from "express";
import mysql from "mysql2";
import dotenv from "dotenv";

const app = express();
app.use(express.json());
dotenv.config();


app.listen(3000, () => {
    console.log("A szerver a 3000-es porton fut");
})