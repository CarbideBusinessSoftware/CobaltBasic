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
        const users = await getUsers(); //Data access layer function getUsers returns all users in the database in an array
        res.send(users);    //If successful, send that array to the frontend.
    } catch(err) {  //Bad user request isn't possible with this route since it has no input
        console.log(err);   //Log detailed error message on server log.
        res.status(500).send('Internal Server Issue, check logs');  //Send 500 level error to frontend.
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
/* Register a New User Post Router
Takes in all user information, especially a username and password to create a new account.
Before using this route, use the get User by Username to confirm whether a username is already taken.
If the username isn't taken, call this route.*/
router.post('/register', function(req, res) {   //serverRootURI/api/users/register
    try {
        const saltRounds = +salt;   //Plus sign turns string from .env file into number. 
        let body = req.body;    //grab the body request
        const myPlainTextPassword = body.Password;  //grab the password as the user typed it in
        bcrypt.genSalt(saltRounds, function(err, salt) {    //Use bcrypt to generate the salt
            if(err) { //If bcrypt generate salt function doesn't work
                throw err; //Escape the try section and notify the frontend using the catch below.
            }
            bcrypt.hash(myPlainTextPassword, salt, async function(err, hash) {  //encrypt the password. Async needed to use addUser from data access layer
                if(err) { throw err; }  //If an error occurs when hashing the password, use catch section to notify frontend
                body.Password = hash;   //Reassign the password to the encrypted password.
                const user = await addUser(body);   //Use Data access layer to add the user with the password encrypted.
                res.send(user); //Send the result (an object containing the user object) of addUser to the frontend.
            });
        });
    } catch(err) {  //If something went wrong
        if(err.error) { //If one of the error conditions (bad request errors) caught by the addUser function is found
            res.status(400).send(err);  //Send a bad request message to the frontend.
        } else {    //If genSalt, hash, or addUser functions don't work because of bad code
            console.log(err);   //Print out the detailed error message to server console.
            res.status(500).send('Internal Server Issue, check logs');  //Send brief message to frontend. Hopefully this error shouldn't be seen by end user.
        }
    }
});

//Put router
/* Replace the current user object with a new user object.
Should only be used when all values you don't want to change are available to include, since all items not included will be removed.
The password should be included, but shouldn't be changed at all since it needs to stay encrypted.
This replace functionality is due to how the updateUser function is written. Ideal for restructuring User data.*/
router.put('/:id', async function(req, res) {   //tag id at the end of the URI: ServerRoot/api/users/typeIdHere
    try {
        const updatedUser = await updateUser(req.params.id, req.body);  //req.params.id allows us to pull id out of URI.
        res.send(updatedUser);  //If successful replace, send object containing the updated user object.
    } catch(err) {  //If something went wrong
        if(err.error) { //If the error was a user input error specifically caught by updatedUser function
            res.status(400).send(err);  //Send a bad request message back to frontend
        } else {    //If error was caused by bad code.
            console.log(err);   //Write detailed error message to the server's console.
            res.status(500).send("Internal Server issue, check logs");  //Send error message to frontend. Hopefully shouldn't been seen by end user, mainly for debugging during development.
        }
    }
});

//Patch routers
/* Non-password patch router.
Originally only used to patch/edit a user's priority level, this patch route
should be used to edit every type of value except for passwords (passwords need to be encrypted).
Request's body only needs to include the values to change. All left out values will remain the same.
Ideal for when changing a single key value. */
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

/* Password only patch router.
Should only be used to change the password, no other values. Passwords should only be changed using this route.
Takes the new unencrypted password from the request and encrypts it before sending the edit change to the Database.*/
router.patch('/password/:id', async function(req, res) {    //Pull the id from the URI
    try {
        const saltRounds = +salt;   //Turn salt rounds string into a number
        let body = req.body;    //Grab the request object
        const myPlainTextPassword = body.Password;  //grab the unencrypted password from the request object
        let updatedUserValues;
        bcrypt.genSalt(saltRounds, function(err, salt) {    //Generate the salt needed to encrypt the password
            if(err) {   //If the genSalt function fails
                throw err; //Skip to the catch portion of the code to send a 500 error.
            }
            bcrypt.hash(myPlainTextPassword, salt, async function(err, hash) {  //Encrypt the password using the salt
                if(err) {   //If the hash function fails
                    throw err;  //Skip to the catch portion of the code to send a 500 error.
                }
                body.Password = hash;   //Reassign the password the encrypted value.
                updatedUserValues = await updateUserValues(req.params.id, req.body);    //Send the object with encrypted password to the data access layer 
                res.send(updatedUserValues);    //If successful, send updated encrypted value
            })
        });
    } catch(err) {  //If something went wrong
        if(err.error) { //If the error came from the updatedUserValues finding a bad request
            res.status(400).send(err);  //Send a 400 level bad request level
        } else {    //If an unforseen error came from updatedUserValues, genSalt, or hash functions
            console.log(err);   //Print out detailed error description to server console.
            res.status(500).send("Internal Server issue, check logs");  //Send front end brief message to view the server's console. Hopefully this doesn't happen during user experience.
        }
    }
});

//Delete router
/* Takes only an id to remove a user. Limit access of this functionality to admins on frontend.
No request body in delete request.*/
router.delete('/:id', async function(req, res) {    //Grab the request's id through the URI.
    try {   //Attempt to remove a user from the database using the Data Access Layer function userRemoved
        const userRemoved = await deleteUser(req.params.id);
        res.send(userRemoved);  //Send result to frontend
    } catch(err) {  //If something went wrong
        if(err.error) { //If bad request error (id not found in database)
            res.status(400).send(err);  //Notify the frontend.
        } else {    //If the error isn't end user generated
            console.log(err);   //Log the error on the server console.
            res.status(500).send("Internal Server issue, check logs");  //Notify the frontend with a 500 level error.
        }
    }
});

module.exports = router;
