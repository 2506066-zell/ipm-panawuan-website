const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { isAuthenticated, isAdmin } = require('../middlewares/authMiddleware');

// GET all artikels (for users)
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const artikels = await prisma.artikel.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(artikels);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching artikels' });
    }
});

// GET single artikel (for users)
router.get('/:id', isAuthenticated, async (req, res) => {
    const { id } = req.params;
    try {
        const artikel = await prisma.artikel.findUnique({ where: { id: parseInt(id) } });
        if (artikel) {
            res.json(artikel);
        } else {
            res.status(404).json({ message: 'Artikel not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error fetching artikel' });
    }
});

// ADMIN routes

// GET all artikels (for admin)
router.get('/admin', isAuthenticated, isAdmin, async (req, res) => {
    // This would typically render an admin view
    res.sendFile(path.join(__dirname, '..', 'views', 'admin-artikel.html'));
});


// POST new artikel
router.post('/admin', isAuthenticated, isAdmin, async (req, res) => {
    const { judul, isi } = req.body;
    try {
        const newArtikel = await prisma.artikel.create({
            data: { judul, isi }
        });
        res.status(201).json(newArtikel);
    } catch (error) {
        res.status(500).json({ message: 'Error creating artikel' });
    }
});

// PUT update artikel
router.put('/admin/:id', isAuthenticated, isAdmin, async (req, res) => {
    const { id } = req.params;
    const { judul, isi } = req.body;
    try {
        const updatedArtikel = await prisma.artikel.update({
            where: { id: parseInt(id) },
            data: { judul, isi }
        });
        res.json(updatedArtikel);
    } catch (error) {
        res.status(500).json({ message: 'Error updating artikel' });
    }
});

// DELETE artikel
router.delete('/admin/:id', isAuthenticated, isAdmin, async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.artikel.delete({ where: { id: parseInt(id) } });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting artikel' });
    }
});


module.exports = router;