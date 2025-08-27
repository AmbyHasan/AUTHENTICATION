//REPLACING TOKEN LOGIC WTIH JWT
//I WONT WRITE MY LOGIC TO GENERATE A TOKEN

const express=require('express');
const app=express();
const JWT_SECRET="amberzindabad";
const jwt=require('jsonwebtoken');
const port=3002;
app.use(express.json());

const users=[];





 //SIGN UP
app.post('/signup' ,(req ,res)=>{
 const username=req.body.username;
 const password=req.body.password;
 
 users.push({
    username : username,
    password:password
 })

 res.json({
    message: " You are successfully signed in"
 })
 console.log(users);
})


//SIGN IN
app.post('/signin', (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    // check if user exists
    let foundUser = null;
    for (let i = 0; i < users.length; i++) {
        if (users[i].username == username && users[i].password == password) {
            foundUser = users[i];
            break; // stop loop once user is found
        }
    }

    if (foundUser) {
        // convert the  username to a JWT
        const token = jwt.sign({
            username:username
        } ,JWT_SECRET); 
      
        res.json({
            token : token
        });

    } else {
        res.status(404).send({
            message: "Invalid username or password"
        });
    }

    console.log(users);
});

//AUTH MIDDLEWARE
function auth(req  ,res ,next){
//checking whether the user exists or not
const token=req.heders.token;
const dedcodedInfo = jwt.verify( token , JWT_SECRET);
if(decodedData.username){
    req.username=decodedData.username;
    next()
}else{
    res.json({
        message: "You are not logged"
    })
}
}



//AN ENDPOINT WHICH RETURNS MY MY DATA ONLY IF I HAVE ALREADY SIGNED UP

app.get('/me' , auth , (req ,res)=>{
     const token=req.headers.token; //jwt token

     const decodedInfo=jwt.verify(token ,JWT_SECRET); //conversion of jwt to username

     const username=decodedInfo.username;


      // check if user  with that token exists or not
    let foundUser = null;
    for (let i = 0; i < users.length; i++) {
        if (users[i].username == username) {
            foundUser = users[i];
           
        }
    }

    if (foundUser) {
        
        res.json({
           username:foundUser.username,
           password: foundUser.password
        });
    } else {
        res.status(401).send({
            message: "Invalid Authetication"
        });
    }

    
})


app.listen(3002);