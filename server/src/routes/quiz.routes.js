const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quiz.controller');



router.get('/list',quizController.findQuiz)
router.get('/latest',quizController.getNewQuiz);
router.get("/", quizController.getAllQuiz);
router.get('/:id',quizController.getQuizById)
router.post('/',quizController.createQuiz)
router.put('/:id',quizController.updateQuiz)
router.delete('/:id',quizController.deleteQuiz)


module.exports = router;