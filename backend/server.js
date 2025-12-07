import express from 'express';
import cors from "cors";

import studentRoute from './studentRoute.js';
const app=express();
app.use(cors());
app.use(express.json());
app.use('/api/student', studentRoute)

app.listen(8081,()=>{
    console.log("server is connect to the server 8081");
    
})