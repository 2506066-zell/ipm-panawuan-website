require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const authRoutes = require('./routes/auth');
// const artikelRoutes = require('./routes/artikel');
// const kuisRoutes = require('./routes/kuis');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Session
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: { secure: process.env.NODE_ENV === 'production' }
}));

// View Engine (serving HTML files)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

app.get('/:page', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', `${req.params.page}`));
});


// Routes
app.use(authRoutes);
// app.use('/artikel', artikelRoutes);
// app.use('/kuis', kuisRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});