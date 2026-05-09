const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Flashcard = require('../models/Flashcard');
const fs = require('fs');
const path = require('path');

const vocabPath = path.join(__dirname, '../data/vocabulary.json');

function getVocabulary() {
  try {
    const data = fs.readFileSync(vocabPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { categories: {} };
  }
}

// Lấy danh sách categories
router.get('/categories', (req, res) => {
  const vocab = getVocabulary();
  const categories = Object.keys(vocab.categories).map(key => ({
    id: key,
    name: vocab.categories[key].name,
    icon: vocab.categories[key].icon,
    wordCount: vocab.categories[key].words.length
  }));
  res.json({ success: true, categories });
});

// Lấy từ vựng theo category
router.get('/category/:categoryId', (req, res) => {
  const vocab = getVocabulary();
  const { categoryId } = req.params;
  
  if (vocab.categories[categoryId]) {
    res.json({
      success: true,
      category: {
        id: categoryId,
        name: vocab.categories[categoryId].name,
        icon: vocab.categories[categoryId].icon,
        words: vocab.categories[categoryId].words
      }
    });
  } else {
    res.status(404).json({ success: false, message: 'Category not found' });
  }
});

// Thêm từ vựng vào flashcards
router.post('/add-to-flashcards', authenticate, async (req, res) => {
  try {
    const { word, meaning, example, category, difficulty } = req.body;
    
    const flashcard = new Flashcard({
      userId: req.user.id,
      question: word,
      answer: `${meaning}\n\n📝 Example: ${example}`,
      category: category || 'Vocabulary',
      difficulty: difficulty || 'medium'
    });
    
    await flashcard.save();
    res.json({ success: true, message: `Added "${word}" to your flashcards` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Tra từ điển
router.get('/define/:word', async (req, res) => {
  try {
    const { word } = req.params;
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    
    if (!response.ok) throw new Error('Word not found');
    
    const data = await response.json();
    const meaning = data[0];
    const definition = meaning.meanings[0]?.definitions[0]?.definition || 'No definition';
    const example = meaning.meanings[0]?.definitions[0]?.example || 'No example';
    
    res.json({ success: true, definition, example });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
});

module.exports = router;