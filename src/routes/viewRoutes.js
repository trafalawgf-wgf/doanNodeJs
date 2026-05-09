const express = require('express');
const router = express.Router();
const viewController = require('../controllers/viewController');
const { requireAuth } = require('../middleware/auth');

router.get('/', viewController.home);
router.get('/login', viewController.loginPage);
router.get('/register', viewController.registerPage);
router.get('/flashcards', requireAuth, viewController.flashcardsPage);
router.get('/flashcards/create', requireAuth, viewController.createFlashcardPage);
router.get('/flashcards/:id/edit', requireAuth, viewController.editFlashcardPage);
router.get('/study', requireAuth, viewController.studyPage);
router.get('/flip', requireAuth, viewController.flipPage);
router.get('/quiz', requireAuth, viewController.quizPage);
router.get('/vocabulary', requireAuth, (req, res) => {
    res.render('vocabulary/index', { user: req.user });
});

module.exports = router;