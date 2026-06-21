
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host:'localhost',
  user:'root',
  password:'password',
  database:'portfolio_db'
});

app.get('/projects',(req,res)=>{
  db.query('SELECT * FROM projects',(err,result)=>{
    if(err) return res.status(500).json(err);
    res.json(result);
  });
});

app.listen(5000,()=>console.log('Server running on port 5000'));
