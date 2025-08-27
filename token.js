const express=require('express');
const app=express();
const port=3001;
app.use(express.json());

const users=[];

//TOKEN GENERATION LOGIC
function generateToken() {
    let options = [
        'a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z',
        'A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
        '0','1','2','3','4','5','6','7','8','9'
    ];

    let token = "";
    for (let i = 0; i < 32; i++) {
        token += options[Math.floor(Math.random() * options.length)];
    }

    return token;
}

// Example usage:
console.log(generateToken()); // Prints a random 32-character token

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
        const token = generateToken(); // CALL the function here
        foundUser.token = token;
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

//AN ENDPOINT WHICH RETURNS MY MY DATA ONLY IF I HAVE ALREADY SIGNED UP

app.get('/me' ,(req ,res)=>{
    const token=req.header.token;

      // check if user  with that token exists or not
    let foundUser = null;
    for (let i = 0; i < users.length; i++) {
        if (users[i].username == username && users[i].password == password) {
            foundUser = users[i];
            break; // stop loop once user is found
        }
    }

    if (foundUser) {
        
        res.json({
           username:foundUser.username,
           password: foundUser.password
        });
    } else {
        res.status({
            message: "Invalid token"
        });
    }

    
})


app.listen(3001);