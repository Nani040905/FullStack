const express= require('express');
const routes = require('./routes/users.js');

const app = express();


const PORT = 5000;


app.use("/users",routes);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
