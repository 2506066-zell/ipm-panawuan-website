const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { isAuthenticated, isAdmin } = require('../middlewares/authMiddleware');

// GET all quizes (for users)
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const kuis = await prisma.kuis.findMany();
        res.json(kuis);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching kuis' });
    }
});

// GET a single quiz with its questions
router.get('/:id', isAuthenticated, async (req, res) => {
    const { id } = req.params;
    try {
        const kuis = await prisma.kuis.findUnique({
            where: { id: parseInt(id) },
            include: { Soal: true }
        });
        if (kuis) {
            // Don't send answers to the client
            kuis.Soal.forEach(s => delete s.jawaban);
            res.json(kuis);
        } else {
            res.status(404).json({ message: 'Kuis not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error fetching kuis' });
    }
});

// POST submit quiz results
router.post('/submit/:id', isAuthenticated, async (req, res) => {
    const kuisId = parseInt(req.params.id);
    const { answers } = req.body; // expecting answers in format [{soalId: 1, jawaban: 'A'}, ...]
    const userId = req.session.userId;

    try {
        const soalKuis = await prisma.soal.findMany({ where: { kuisId } });
        let skor = 0;
        soalKuis.forEach(soal => {
            const userAnswer = answers.find(a => a.soalId === soal.id);
            if (userAnswer && userAnswer.jawaban === soal.jawaban) {
                skor++;
            }
        });

        const finalScore = (skor / soalKuis.length) * 100;

        await prisma.hasil.create({
            data: {
                userId,
                kuisId,
                skor: finalScore
            }
        });

        res.json({ message: 'Hasil kuis berhasil disimpan', skor: finalScore });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting kuis' });
    }
});


// ADMIN routes for KUIS will be added here

module.exports = router;