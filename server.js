require('dotenv').config();
const express = require('express');
const app = express();
const path = require('path')
const connectDB = require('./config/db');
const cookieParser = require('cookie-parser');
const usersRouter = require('./routes/usersRouter');
const productsRouter = require('./routes/productsRouter');
const ownersRouter = require('./routes/ownersRouter');

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

app.use('/users', usersRouter);
app.use('/owners', ownersRouter);
app.use('/products', productsRouter);

async function startServer(){
  try {
     await connectDB();
     app.listen(process.env.PORT, function (err) {
       console.log(`server has started on port ${process.env.PORT}`);
     });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }   
}

startServer();
