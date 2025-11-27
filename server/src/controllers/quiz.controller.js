const quizService = require('../services/quiz.service')
    

const findQuiz = async(req,res)=>{
    try {
        let { searchTerm,sortBy="createdAt", sortOrder, page, pageSize,semester } = req.query;

        sortOrder = sortOrder === 'asc' ? 1 : -1;
        page = Number(page) || 1;
        pageSize = Number(pageSize) || 10;

        let queryFilter = {};

        if (searchTerm && searchTerm !== 'null') {
            queryFilter.$or = [// The regex pattern ensures it finds partial matches
                { title: { $regex: ".*" + searchTerm + ".*", $options: 'i' } },
                { course: { $regex: ".*" + searchTerm + ".*", $options: 'i' } },
                { semester: { $regex: ".*" + searchTerm + ".*", $options: 'i' } },
            ];
        }
        if (semester && semester !== 'null') {
            queryFilter.semester = semester;
        }

        const Quizs = await quizService.findQuizService(queryFilter,sortBy, sortOrder, page, pageSize);
        const total = await quizService.countQuizService(queryFilter);

        res.status(200).json({
            total,
            page,
            pageSize,
            totalPages: Math.ceil(total / pageSize),
            data: Quizs
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
    }




const getAllQuiz=async (req, res) => {
    try {
        const Quizs = await quizService.getAllQuizService();
        res.status(200).json(Quizs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const createQuiz=async(req,res)=>{
    try{
        const Quiz = await quizService.createQuizService(req.body); 
        return res.status(201).json(Quiz);
    }catch(err){
        res.status(500).json({ error: err.message });
    }
}


const updateQuiz=async(req,res)=>{
    try{
        const Quiz = await quizService.updateQuizService(req.params.id,req.body);
        if(!Quiz){
            return res.status(404).json({ message: 'Quiz not found' });
        }
        
        res.status(200).json(Quiz);
    }catch(error){
        res.status(500).json({ error: error.message });
    }
}

const getQuizById=async(req,res)=>{
    try {
        const { id } = req.params;
        const Quiz = await quizService.getQuizByIdService(id);
        if (!Quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }
        res.status(200).json(Quiz);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


const deleteQuiz =async(req,res)=>{
    try{
        const {id} = req.params;
        const Quiz = await quizService.deleteQuizService(id);
        if(!Quiz){
            return res.status(404).json({ message: 'Quiz not found' });
        }
        res.status(200).json({ message: 'Quiz deleted successfully',Quiz });
    }catch(error){
        res.status(500).json({ error: error.message });
    }
}

const getNewQuiz = async (req, res) => {
    try{
        const Quizs = await quizService.getNewQuizsService();
        res.status(200).json(Quizs);
    }catch(error){
        res.status(500).json({ error: error.message });
    }
}

module.exports = {
    findQuiz,
    getAllQuiz,
    createQuiz,
    updateQuiz,
    getQuizById,
    deleteQuiz,
    getNewQuiz
}