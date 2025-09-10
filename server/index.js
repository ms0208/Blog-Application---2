import express from 'express';
import cors from 'cors';
import connectdatabase from './config/db.js';
import authroutes from './routers/blog.js';
const app = express();
const PORT = 9000;

connectdatabase();
app.use(cors());

app.use(express.json());
app.use(express.static("public/upload"));
app.get('/',(req,res)=>{
    res.send("API is running..");
});

//API ROUTES
app.use('/api',authroutes);
app.listen(PORT,()=>{
    console.log(`Server is running from: ${PORT} PORT`)
});