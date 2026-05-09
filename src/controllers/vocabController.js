const fs = require('fs');
const path = require('path');
const Flashcard = require('../models/Flashcard');

const vocabDataPath = path.join(__dirname, '../data/vocabulary.json');

const getVocabData = () => {
    const jsonData = fs.readFileSync(vocabDataPath, 'utf-8');
    return JSON.parse(jsonData);
};

exports.getAllCategories = (req, res) => {
    try {
        const data = getVocabData();
        // Chuyển object categories thành mảng
        const categories = Object.keys(data.categories).map(key => ({
            id: key,
            name: data.categories[key].name,
            icon: data.categories[key].icon,
            wordCount: data.categories[key].words.length
        }));
        res.json({ success: true, categories });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Lỗi tải danh sách chủ đề' });
    }
};

exports.getCategoryById = (req, res) => {
    try {
        const data = getVocabData();
        const category = data.categories[req.params.id];
        
        if (!category) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy chủ đề' });
        }
        
        // Thêm id vào response
        const result = {
            id: req.params.id,
            name: category.name,
            icon: category.icon,
            words: category.words
        };
        
        res.json({ success: true, category: result });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Lỗi tải dữ liệu chủ đề' });
    }
};

exports.addToFlashcards = async (req, res) => {
    try {
        const { word, meaning, example, category, difficulty } = req.body;
        
        if (!req.user) {
            return res.status(401).json({ success: false, message: 'Vui lòng đăng nhập' });
        }

        const newFlashcard = new Flashcard({
            userId: req.user._id,  // ← SỬA: user → userId
            question: word,
            answer: `Nghĩa: ${meaning}\nVí dụ: ${example}`,
            category: category,
            difficulty: difficulty || 'medium'
        });

        await newFlashcard.save();
        res.json({ success: true, message: 'Đã thêm vào thẻ cá nhân' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Lỗi khi lưu thẻ' });
    }
};