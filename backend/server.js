const express=require("express")
const dotenv=require("dotenv")
const mongoose=require("mongoose")
dotenv.config();

const app=express();
const cors = require('cors');

const  userRoutes=require("./routes/urlRoutes");






app.use(express.json());


mongoose.connect(process.env.URL)
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

app.use(
  cors({
    origin: "http://localhost:3001"
  })
);


app.use('/api',userRoutes);


app.listen(5000, () => console.log('Server running on port 5000'));