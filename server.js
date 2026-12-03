const express = require("express");
const { default: rateLimit } = require("express-rate-limit");
const app = express();
const port = 8080;

// const fs = require('fs');
// const http = require('http');
// const https = require('https');
// const serverKey = fs.readFileSync('sslcert/server.key', 'utf8');
// const serverCert = fs.readFileSync('sslcert/server.crt', 'utf8');

// var credentials = {key: serverKey, cert: serverCert};
// var httpsServer = https.createServer(credentials, app)
// httpsServer.listen(port)


//DoS Attack prevention - limiting size of data transfer
app.use(express.urlencoded({ extend: true }));
app.use(express.json({ limit: "10kb" }));

//Importing rate limit to set a max amount of requests a user can make
//Limits how many requests can be made to the server in general (e.g. resetting a page)
const limiter = rateLimit({
    max: 1000,
    windowMs: 60 * 60 * 1000, 
    message: "Too many requests"
});
//app.use(limiter);

const formLimiter = rateLimit({
    max: 5,
    windowMs: 60 * 60 * 1000, 
    message: "Too many requests",
});


app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile('index.html', (err)=>{
        if (err)
            console.log(err);
    });
});

app.listen(port, () => {
    console.log(`myapp is listening on port ${port}!`);
});


app.use(express.json());

//Post handler for newsletter sign-up form
app.post("/newsletterSubmit", formLimiter, (req, res) =>{
    //Server-side data validation
    if(req.body.email.length > 0 && req.body.firstname.length > 0 && req.body.lastname.length > 0)
    {
        console.log(req.body);
        let email = req.body.email;
        let firstname = req.body.firstname;
        let lastname = req.body.lastname;
        res.json({email:email, firstname:firstname, lastname:lastname});
    }
    //Returns an error to client side to display the message on the web page
    else {
        res.status(400).json({error: "All fields are required"});
    }
    
});

//Post handler for contact form
app.post("/contactSubmit", formLimiter, (req, res) =>{
     //Server-side data validation
    if(req.body.firstname.length > 0 && req.body.lastname.length > 0 
        && req.body.email.length > 0 && req.body.message.length > 0)
    {
        console.log(req.body);
        let firstname = req.body.firstname;
        let lastname = req.body.lastname;
        let email = req.body.email;
        let message = req.body.message;
        res.json({email:email, firstname:firstname, lastname:lastname, message:message});
    }
    //Returns an error to client side to display the message on the web page
    else {
        res.status(400).json({error: "All fields are required"});
    } 
});