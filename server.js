const express = require("express");
const { default: rateLimit } = require("express-rate-limit");
const app = express();
const port = 8080;

//DoS Attack prevention - limiting size of data transfer
app.use(express.urlencoded({ extend: true }));
app.use(express.json({ limit: "10kb" }));

//Importing rate limit to set a max amount of requests a user can make
//Limits how many requests can be made to the server in general (e.g. resetting a page)
const limiter = rateLimit({
    max: 200,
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
    console.log(req.body);
    let email = req.body.email;
    let firstname = req.body.firstname;
    let lastname = req.body.lastname;
    res.json({email:email, firstname:firstname, lastname:lastname});
});

//Post handler for contact form
app.post("/contactSubmit", formLimiter, (req, res) =>{
    console.log(req.body);
    let firstname = req.body.firstname;
    let lastname = req.body.lastname;
    let email = req.body.email;
    let message = req.body.message;
    res.json({email:email, firstname:firstname, lastname:lastname, message:message});
});