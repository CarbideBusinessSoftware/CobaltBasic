const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const salt = process.env.SALT;
const privateKey = process.env.PRIVATE_KEY;
const {getUsers, getUserById, getUserByUsername, addUser, updateUser, updateUserValues, deleteUser} = require('../../data/users');

//Get routers
router.get('/', async function(req, res) {
    try {
        const users = await getUsers();
        res.send(users);
    } catch(err) {
        console.log(err);
        res.status(500).send('Internal Server Issue, check logs');
    }
});

router.get('/id/:token', async function(req,res) {
    try {
        const decoded = jwt.verify(req.params.token, privateKey);
        const _id = decoded._id;
        const user = await getUserById(_id);
        delete user.Password;
        res.send(user);
    } catch(err) {
        if(err.error) {
            res.status(400).send(err);
        } else {
            console.log(err);
            res.status(500).send("Interal Server Issue, check logs");
        }
    }
});

router.get('/username/:username', async function(req, res) {
    try {
        const dbUser = await getUserByUsername(req.params.username);
        res.send(dbUser);
    } catch(err) {
        console.log(err);
        res.status(500).send('Internal Server Issue, check logs');
    }
});

//Post routers

router.post('/login', async function(req, res) {
    try {
        const user = await getUserByUsername(req.body.Username);
        if(user.length === 0) {
            res.status(401).send('Login Failed');
            console.log(`${req.body.Username} doesn't exist`);
        } else if(user.length > 1) {
            res.status(500).send('Login Failed');
            console.log(`${req.body.Username} exists more than once`);
        } else {
            bcrypt.compare(req.body.Password, user[0].Password, function(err, result) {
                if(err) {throw err;}
                if(!result) {
                    res.status(401).send('Login Failed');
                    console.log(`Provided password for ${req.body.Username} doesn't match`);
                } else {
                    let expire = new Date(Date.now());
                    expire.setDate(expire.getDate() + 7);
                    jwt.sign({expires: expire, _id: user[0]._id}, privateKey, {algorithm: 'HS512'}, function(err, token) {
                        if(err) {throw err;}
                        console.log(token);
                        res.set('authentication', token);
                        res.set('Access-Control-Expose-Headers', 'authentication');
                        res.send();
                    });
                }
            });
        }
    } catch(err) {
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
