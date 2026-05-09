const flashcardService = require('../services/flashcardService');

class FlashcardController {
    async createFlashcard(req, res, next) {
        try {
            const flashcard = await flashcardService.createFlashcard(req.user.id, req.body);
            res.status(201).json({ success: true, message: 'Tạo thẻ thành công', flashcard });
        } catch (error) {
            next(error);
        }
    }
    
    async getFlashcards(req, res, next) {
        try {
            const flashcards = await flashcardService.getFlashcardsByUser(req.user.id, req.query);
            res.status(200).json({ success: true, flashcards });
        } catch (error) {
            next(error);
        }
    }
    
    async getFlashcard(req, res, next) {
        try {
            const flashcard = await flashcardService.getFlashcardById(req.params.id, req.user.id);
            res.status(200).json({ success: true, flashcard });
        } catch (error) {
            next(error);
        }
    }
    
    async updateFlashcard(req, res, next) {
        try {
            const flashcard = await flashcardService.updateFlashcard(req.params.id, req.user.id, req.body);
            res.status(200).json({ success: true, message: 'Cập nhật thành công', flashcard });
        } catch (error) {
            next(error);
        }
    }
    
    async deleteFlashcard(req, res, next) {
        try {
            await flashcardService.deleteFlashcard(req.params.id, req.user.id);
            res.status(200).json({ success: true, message: 'Xóa thành công' });
        } catch (error) {
            next(error);
        }
    }
    
    async reviewFlashcard(req, res, next) {
        try {
            const flashcard = await flashcardService.reviewFlashcard(req.params.id, req.user.id, req.body.isCorrect);
            res.status(200).json({ success: true, message: 'Đã ghi nhận', flashcard });
        } catch (error) {
            next(error);
        }
    }
    
    async getStats(req, res, next) {
        try {
            const stats = await flashcardService.getStats(req.user.id);
            res.status(200).json({ success: true, stats });
        } catch (error) {
            next(error);
        }
    }
    
    async getCategories(req, res, next) {
        try {
            const categories = await flashcardService.getCategories(req.user.id);
            res.status(200).json({ success: true, categories });
        } catch (error) {
            next(error);
        }
    }
    
   //pt
    async getFlashcardsPaginated(req, res, next) {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const filters = {
                category: req.query.category,
                difficulty: req.query.difficulty
            };
            
            const result = await flashcardService.getFlashcardsWithPagination(
                req.user.id,
                page,
                limit,
                filters
            );
            
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }
    
    //cm
    async getAlphabetIndex(req, res, next) {
        try {
            const letters = await flashcardService.getAlphabetIndex(req.user.id);
            res.status(200).json({ success: true, letters });
        } catch (error) {
            next(error);
        }
    }
    
    //LẤY THEO CHỮ CÁI 
    async getFlashcardsByLetter(req, res, next) {
        try {
            const letter = req.params.letter;
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            
            const result = await flashcardService.getFlashcardsByLetter(
                req.user.id,
                letter,
                page,
                limit
            );
            
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new FlashcardController();