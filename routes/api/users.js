const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');   //used for encrypting passwords
const jwt = require('jsonwebtoken');    //used to keep a user logged in
const salt = process.env.SALT;  //Secret number used in password encryption
const privateKey = process.env.PRIVATE_KEY; //Secret String used in password encryption
const {getUsers, getUserById, getUserByUsername, addUser, updateUser, updateUserValues, deleteUser} = require('../../data/users');
//All User routes will begin at the server's root address
//Get routers
//Get all users router. Returns an array of user objects.
router.get('/', async function(req, res) {  //req needs to be there despite not being used so we can access res
    try {
        const users = await getUsers();
        res.send(users);
    } catch(err) {
        console.log(err);
        res.status(500).send('Internal Server Issue, check logs');
    }
});

/* Get User by Token Route
Expects a JWT (JSON Web Token) that is created by the login Post further down.
If a valid token is given, return a user object. If the token is expired, notify the user
with a 401 error. Used to keep a user logged in for a brief period of time.*/
router.get('/id/:token', async function(req,res) {
    try {
        const decoded = jwt.verify(req.params.token, privateKey);   //break down the encrypted token so we can read it
        const _id = decoded._id;    //get the user's Mongo ObjectID.
        const user = await getUserById(_id);    //Use the Data Access Layer function to get the User from the Database
        delete user.Password;   //Remove Password info before sending to the frontend.
        res.send(user); //Send the frontend the user object
    } catch(err) {
        if(err.error) { //If the error was caused by a typical bad request caught by the Data Access Layer
            res.status(400).send(err);
        } else if(err.name === "TokenExpiredError") {   //if the token's exp value has passed
            res.status(401).send({error: "Token is expired"});  //Notify the frontend so the token can be tossed
        } else {    //If the error was caused by bad code writing. Hopefully never seen by end user.
            console.log(err);   //Print out detailed message to server's console.
            res.status(500).send("Interal Server Issue, check logs");   //Prompt user to check server console.
        }
    }
});
/* Get User by Username Route
Expects a Username. If it is a vaild username in the database, the Route will return the corresponding user.
Used primarily to check whether a username is already taken during registration to prevent duplicate usernames.*/
router.get('/username/:username', async function(req, res) {    //Async and await used due to Data access layer function returning a promise.
    try {   //Attempt to use Data access layer function and send successful result to frontend
        const dbUser = await getUserByUsername(req.params.username);
        res.send(dbUser);
    } catch(err) {  //If something went wrong.
        console.log(err);
        res.status(500).send('Internal Server Issue, check logs');
    }
});

//Post routers
/* Login a user Post Router.
Expects an object with the username and password. If the username and password are valid, return a JWT token
as evidence that the user is logged in.
*/
router.post('/login', async function(req, res) {
    try {
        const user = await getUserByUsername(req.body.Username);    //get an array of user objects with the same username (hopefully length of 1).
        if(user.length === 0) { //If the username isn't in the database.
            res.status(401).send('Login Failed');   //Be generic with why login failed to frontend
            console.log(`${req.body.Username} doesn't exist`);  //Be specific with why login failed to server
        } else if(user.length > 1) {    //If more than one user account has the same username. Should never happen!
            res.status(500).send('Login Failed');
            console.log(`${req.body.Username} exists more than once`);
        } else {    //User input a valid username, proceed with password.
            bcrypt.compare(req.body.Password, user[0].Password, function(err, result) { //Compared encrypted password in database with user inputted password.
                if(err) {throw err;}    //If something goes wrong with compare function, throw an error
                if(!result) {   //If the password doesn't match
                    res.status(401).send('Login Failed');   //Send generic error message
                    console.log(`Provided password for ${req.body.Username} doesn't match`);    //Log detailed password
                } else {
                    let expire = (Date.now()/1000) + 300;   //Convert Date.now output to seconds and add 300 seconds (5 minutes). Token will expire 5 minutes after login.
                    jwt.sign({exp: expire, _id: user[0]._id}, privateKey, {algorithm: 'HS512'}, function(err, token) {  //Create token and send it.
                        if(err) {throw err;}    //If creating token fails, throw an error
                        console.log(token);
                        res.set('authentication', token);   //Send the token in authentication
                        res.set('Access-Control-Expose-Headers', 'authentication'); //Allow the frontend to read this value
                        res.send(); //Send it off to frontend
                    });
                }
            });
        }
    } catch(err) {  //If getUserByUsername fails, send error message. Hopefully should never should happen to end user.
        console.log(err);
        res.status(500).send('Internal Server Issue, check logs');
    }
});

router.post('/register', function(req, res) {
    try {
        const saltRounds = +salt;
        let body = req.body;
        const myPlainTextPassword = body.Password;
        bcrypt.genSalt(saltRounds, function(err, salt) {
            if(err) { throw err; }
            bcrypt.hash(myPlainTextPassword, salt, async function(err, hash) {
                if(err) { throw err; }
                body.Password = hash;
                const user = await addUser(body);
                res.send(user);
            });
        });
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send('Internal Server Issue, check logs')
        }
    }
});

//Put router
router.put('/:id', async function(req, res) {
    try {
        const updatedUser = await updateUser(req.params.id, req.body);
        res.send(updatedUser);
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send("Internal Server issue, check logs");
        }
    }
});

//Patch router
router.patch('/priority/:id', async function(req, res) {
    try {
        const updatedUserValues = await updateUserValues(req.params.id, req.body);
        res.send(updatedUserValues);
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send("Internal Server issue, check logs");
        }
    }
});

//Patch router
router.patch('/password/:id', async function(req, res) {
    try {
        const saltRounds = +salt;
        let body = req.body;
        const myPlainTextPassword = body.Password;
        let updatedUserValues;
        bcrypt.genSalt(saltRounds, function(err, salt) {
            if(err) { throw err; }
            bcrypt.hash(myPlainTextPassword, salt, async function(err, hash) {
                if(err) {throw err; }
                body.Password = hash;
                updatedUserValues = await updateUserValues(req.params.id, req.body);
                res.send(updatedUserValues);
            })
        });

    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send("Internal Server issue, check logs");
        }
    }
});

//Delete router
router.delete('/:id', async function(req, res) {
    try {
        const userRemoved = await deleteUser(req.params.id);
        res.send(userRemoved);
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send("Internal Server issue, check logs");
        }
    }
});

module.exports = router;
