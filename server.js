const express = require('express');
const app = express();
const hbs = require('hbs');
const nocache = require('nocache')
const session = require('express-session');

app.use(express.static('public'));
app.set('view engine', 'hbs');

const username = 'admin'
const password = 'admin@123'

app.use(express.urlencoded({ extended: true }));
app.use(express.json())

app.use(session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
}))

app.use(nocache())

app.get('/', (req, res) => {
    if (req.session.user) {
        res.render('home', { page: 'home' })
    } else {
        res.render('login', { page: 'login' })
    }

})
app.post('/verify', (req, res) => {
    console.log(req.body);

    if (req.body.username === username && req.body.password === password) {
        req.session.user = req.body.username
        res.redirect('home');
    }

    else {
        req.session.passwordwrong = true;
        res.redirect('/home');
    }
})

app.get('/home', (req, res) => {
    if (req.session.user) {
        res.render('home')
    } else {
        if (req.session.passwordwrong) {
            res.render('login', {
                page: 'login',
                msg: 'Invalid Credentials'
            });
        } else {
            res.render('login', { page: 'login' })
        }

    }
});

app.listen(3003, () => console.log('Server running at port 3003'));
