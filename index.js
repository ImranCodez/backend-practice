// ........express js ta require kora lagbe first a ....//
const express = require("express");

// .......akhne   app veriable name er modde ata k store kore rakte hobe..//
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
   
  res.send("helllo world");
}),
// .........clintside theke data dora ......//
// ..login part ...................//
  app.post("/login", (req, res) => {
    const {email,password}= req.body
    if(!email)return res.send({error:'Email is required'})
    if(!password)return res.send({error:'password is required'})
           
     console.log(password)
     console.log(email)

   const user={
    email,
    password,
   }
        // ..........sucess otp part ...........//
    res.status(200).send({successful:"Longin successful" ,user});
  });
  // .............resistration part................//

app.post('/resistration',(req,res)=>{
      const {email,name,password}=req.body
      // const passregix=([!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])
      // ........Validatiion......//
      
      if(!email){return res.send({email:'email requird'})}
      if(!name){return res.send({name :'name is required'})}
      if(!password){return res.send({pasword:'password is required'})} 
      res.send([{success:"yes resistratiion is successful",user}])
        // ..........sucess otp part ...........//

      const user ={
        email,
        password,
        name,
      }
    })

// ........server runnign korar jonno listen(8000,()=>{}) use korte tar modde
// akta funtion create kore amra cheak kore j server run hocce ki na ...//


app.listen(8000, () => {
     
  console.log("server is running");
});

// api end point check  korar jonno amra akta tool use korbo jejtear
// nam holo post man postman lekh te hove download post man then dowload
// login kore nite hove jate kore amader project er data gullu save thaeke //
