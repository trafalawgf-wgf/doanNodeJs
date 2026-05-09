const Flashcard = require('../models/Flashcard');

class FlashcardService {
    async createFlashcard(userId, flashcardData) {
        const { error } = require('../helpers/validation').flashcardValidation(flashcardData);
        if (error) throw new Error(error.details[0].message);
        
        const flashcard = new Flashcard({ ...flashcardData, userId });
        await flashcard.save();
        return flashcard;
    }
    
    async getFlashcardsByUser(userId, filters = {}) {
        const query = { userId };
        if (filters.category) query.category = filters.category;
        if (filters.difficulty) query.difficulty = filters.difficulty;
        if (filters.mastered !== undefined) query.mastered = filters.mastered === 'true';
        
        return await Flashcard.find(query).sort({ createdAt: -1 });
    }
    
    async getFlashcardById(id, userId) {
        const flashcard = await Flashcard.findOne({ _id: id, userId });
        if (!flashcard) throw new Error('Flashcard not found');
        return flashcard;
    }
    
    async updateFlashcard(id, userId, updateData) {
        const flashcard = await Flashcard.findOne({ _id: id, userId });
        if (!flashcard) throw new Error('Flashcard not found');
        Object.assign(flashcard, updateData);
        await flashcard.save();
        return flashcard;
    }
    
    async deleteFlashcard(id, userId) {
        const flashcard = await Flashcard.findOneAndDelete({ _id: id, userId });
        if (!flashcard) throw new Error('Flashcard not found');
        return flashcard;
    }
    
    async reviewFlashcard(id, userId, isCorrect) {
        const flashcard = await Flashcard.findOne({ _id: id, userId });
        if (!flashcard) throw new Error('Flashcard not found');
        
        flashcard.reviewCount += 1;
        if (isCorrect) {
            flashcard.correctCount += 1;
            if (flashcard.correctCount >= 5) flashcard.mastered = true;
        } else {
            flashcard.mastered = false;
            flashcard.correctCount = 0;
        }
        await flashcard.save();
        return flashcard;
    }
    
    async getCategories(userId) {
        const categories = await Flashcard.distinct('category', { userId });
        return categories.filter(cat => cat !== null);
    }
    
    async getStats(userId) {
        const total = await Flashcard.countDocuments({ userId });
        const mastered = await Flashcard.countDocuments({ userId, mastered: true });
        const easy = await Flashcard.countDocuments({ userId, difficulty: 'easy' });
        const medium = await Flashcard.countDocuments({ userId, difficulty: 'medium' });
        const hard = await Flashcard.countDocuments({ userId, difficulty: 'hard' });
        
        return {
            total,
            mastered,
            easy,
            medium,
            hard,
            progress: total > 0 ? Math.round((mastered / total) * 100) : 0
        };
    }
    
    // PHÂN TRANG 
    async getFlashcardsWithPagination(userId, page = 1, limit = 10, filters = {}) {
        const query = { userId: userId };
        
        if (filters.category) query.category = filters.category;
        if (filters.difficulty) query.difficulty = filters.difficulty;
        
        const skip = (page - 1) * limit;
        const total = await Flashcard.countDocuments(query);
        const flashcards = await Flashcard.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        
        return {
            success: true,
            data: flashcards,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                totalItems: total,
                itemsPerPage: limit,
                hasPrevPage: page > 1,
                hasNextPage: page < Math.ceil(total / limit),
                prevPage: page > 1 ? page - 1 : null,
                nextPage: page < Math.ceil(total / limit) ? page + 1 : null
            }
        };
    }
    
    //  CHỈ MỤC ALPHABET 
    async getAlphabetIndex(userId) {
        const flashcards = await Flashcard.find({ userId: userId }).select('question');
        const letters = new Set();
        
        flashcards.forEach(card => {
            const firstChar = card.question.trim().charAt(0).toUpperCase();
            if (firstChar.match(/[A-Z]/)) letters.add(firstChar);
        });
        
        return Array.from(letters).sort();
    }
    
    // LẤY THEO CHỮ CÁI 
    async getFlashcardsByLetter(userId, letter, page = 1, limit = 10) {
        const query = { 
            userId: userId,
            question: { $regex: `^${letter}`, $options: 'i' }
        };
        
        const skip = (page - 1) * limit;
        const total = await Flashcard.countDocuments(query);
        const flashcards = await Flashcard.find(query)
            .sort({ question: 1 })
            .skip(skip)
            .limit(limit);
        
        return {
            success: true,
            data: flashcards,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                totalItems: total,
                itemsPerPage: limit,
                currentLetter: letter
            }
        };
    }
}

module.exports = new FlashcardService();