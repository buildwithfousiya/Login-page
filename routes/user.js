const express = require('express')
const user = express.Router()

const username = 'admin'
const password = 'admin@123'

//login page
user.get('/', (req, res) => {
    if (req.session.user) {
        res.redirect('/home')
    } else {
        res.render('login', { page: 'login' });
    }
});

//verify login
user.post('/verify', (req, res) => {

    console.log(req.body); // username and password

    if (req.body.username === username && req.body.password === password) {
        req.session.user = req.body.username;
        res.redirect('/home');
    } else {
        res.render('login', {
            page: 'login',
            msg: 'Invalid Credentials'
        });
    }
});

//home page
user.get('/home', (req, res) => {
    if (req.session.user) {
        res.render('home', { page: 'home' })
    } else {
        res.redirect('/');
    }
});

//logout
user.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.render('login', {
            page: 'login',
        });
    });
});

module.exports = user