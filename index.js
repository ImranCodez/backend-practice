// ........express js ta require kora lagbe first a ....//
const express = require("express");

// .......acta app veriable name er modde ata k store kore rakte hobe..//
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
   
  res.send("helllo world");
}),
// .........clintside theke data dora ......//
  app.post("/login", (req, res) => {
    const {email,password}= req.body
    if(!email)return res.send('Email is required')
    if(!password)return res.send('password is required')
    
     console.log(password)
     console.log(email)
    res.send("YES we can cathe data from frontend");
  });

// ........server runnign korar jonno listen(8000,()=>{}) use korte tar modde
// akta funtion create kore amra cheak kore j server run hocce ki na ...//
app.listen(8000, () => {
  console.log("server is running");
});

// api end point check  korar jonno amra akta tool use korbo jejtear
// nam holo post man postman lekh te hove download post man then dowload
// login kore nite hove jate kore amader project er data gullu save thaeke //
