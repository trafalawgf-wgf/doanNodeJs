const flashcardService = require('../services/flashcardService');

class ViewController {
  async home(req, res) {
    try {
      if (req.user) {
        const stats = await flashcardService.getStats(req.user.id);
        return res.render('home', { user: req.user, stats: stats });
      }
      res.render('home', { user: null, stats: null });
    } catch (error) {
      res.render('home', { user: req.user || null, stats: null });
    }
  }
  
  loginPage(req, res) {
    if (req.user) return res.redirect('/');
    res.render('auth/login', { user: null });
  }
  
  registerPage(req, res) {
    if (req.user) return res.redirect('/');
    res.render('auth/register', { user: null });
  }
  
  async flashcardsPage(req, res) {
    try {
      const flashcards = await flashcardService.getFlashcardsByUser(req.user.id);
      const stats = await flashcardService.getStats(req.user.id);
      const categories = await flashcardService.getCategories(req.user.id);
      
      res.render('flashcards/index', {
        user: req.user,
        flashcards: flashcards,
        stats: stats,
        categories: categories
      });
    } catch (error) {
      res.redirect('/');
    }
  }
  
  createFlashcardPage(req, res) {
    res.render('flashcards/create', { user: req.user });
  }
  
  async editFlashcardPage(req, res) {
    try {
      const flashcard = await flashcardService.getFlashcardById(req.params.id, req.user.id);
      res.render('flashcards/edit', { user: req.user, flashcard: flashcard });
    } catch (error) {
      res.redirect('/flashcards');
    }
  }
  
  async studyPage(req, res) {
    try {
      const flashcards = await flashcardService.getFlashcardsByUser(req.user.id);
      res.render('flashcards/study', { user: req.user, flashcards: flashcards });
    } catch (error) {
      res.redirect('/');
    }
  }
  
  async flipPage(req, res) {
    try {
      const flashcards = await flashcardService.getFlashcardsByUser(req.user.id);
      res.render('flashcards/flip', { user: req.user, flashcards: flashcards });
    } catch (error) {
      res.redirect('/');
    }
  }
  
  async quizPage(req, res) {
    try {
      const flashcards = await flashcardService.getFlashcardsByUser(req.user.id);
      res.render('flashcards/quiz', { user: req.user, flashcards: flashcards });
    } catch (error) {
      res.redirect('/');
    }
  }
}

module.exports = new ViewController();