function isAuthenticated(req, res, next) {
    if (req.session.userId) {
        return next();
    }
    res.status(401).redirect('/');
}

function isAdmin(req, res, next) {
    if (req.session.role === 'ADMIN') {
        return next();
    }
    res.status(403).send('Forbidden');
}

module.exports = { isAuthenticated, isAdmin };