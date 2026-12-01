const express = require("express");
const app = express();
const port = 8080;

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
app.post("/newsletterSubmit", (req, res) =>{
    console.log(req.body);
    let email = req.body.email;
    let firstname = req.body.firstname;
    let lastname = req.body.lastname;
    res.json({email:email, firstname:firstname, lastname:lastname});
});

//Post handler for contact form
app.post("/contactSubmit", (req, res) =>{
    console.log(req.body);
    let firstname = req.body.firstname;
    let lastname = req.body.lastname;
    let email = req.body.email;
    let message = req.body.message;
    res.json({email:email, firstname:firstname, lastname:lastname, message:message});
});