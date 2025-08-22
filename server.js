const express= require('express')
const app = express()
require('dotenv').config({silent: true});
const db = require('./db')
app.use(express.json())
app.use('/upload', express.static('upload'))
const cors = require('cors')

const path=require('path');
app.use('/image', express.static(path.join(__dirname,'image')))


// Example: allow access to 'image' folder in root
app.use('/image', express.static(path.join(__dirname, 'image')));


app.use(cors({
  origin:'*', // your frontend URL
//   credentials: true // if you want to allow cookies / auth headers
}));


app.use((req, res, next) => {
  req.setTimeout(0); // disables request timeout
  res.setTimeout(0);
  next();
});

app.use(express.static(path.join(__dirname,'frontend')));

const userRoutes = require('./backend/routes/userroutes')
app.use('/user', userRoutes)

const commentroutes = require('./backend/routes/commentroutes')
app.use('/comment',commentroutes)

const videoroutes = require('./backend/routes/videoroutes')
app.use('/video',videoroutes)

const subscriptionroutes = require('./backend/routes/subscriptionroutes')
app.use('/subscription',subscriptionroutes);

const reportroutes= require('./backend/routes/reportroutes')
app.use('/report',reportroutes)

const PORT = process.env.PORT ||5000;
const server=app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
})
server.setTimeout(0)// disables server-level timeout