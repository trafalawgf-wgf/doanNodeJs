const express = require('express');
const router = express.Router();
const flashcardController = require('../controllers/flashcardController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

// Các route hiện có
router.post('/', flashcardController.createFlashcard);
router.get('/', flashcardController.getFlashcards);
router.get('/stats', flashcardController.getStats);
router.get('/categories', flashcardController.getCategories);
//pt
router.get('/paginated', flashcardController.getFlashcardsPaginated);
// cm
router.get('/alphabet-index', flashcardController.getAlphabetIndex);
// cm2
router.get('/by-letter/:letter', flashcardController.getFlashcardsByLetter);

router.get('/:id', flashcardController.getFlashcard);
router.put('/:id', flashcardController.updateFlashcard);
router.delete('/:id', flashcardController.deleteFlashcard);
router.post('/:id/review', flashcardController.reviewFlashcard);

module.exports = router;