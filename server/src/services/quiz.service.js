const quizRepo = require('../repositories/quiz.repo')


const findQuizService = async(queryFilter, sortBy, sortOrder, page, pageSize) => {
  return await quizRepo.findQuizRepo(queryFilter, sortBy, sortOrder, page, pageSize);
};


const countQuizService = async (filter = {}) => {
  return await quizRepo.countQuizRepo(filter);
};

const getAllQuizService=async()=>{
    return await quizRepo.getAllQuizRepo()
}

const createQuizService=async(newData)=>{
    return await quizRepo.createQuizRepo(newData)
}

const updateQuizService=async(id,update)=>{
    const existingQuiz =await quizRepo.getQuizByIdRepo(id);
    if (!existingQuiz) 
    {
        throw Error("Quiz not found!");
    }

    return await quizRepo.updateQuizRepo(id,update)
}

const getQuizByIdService=async(id)=>{
    const existingQuiz =await quizRepo.getQuizByIdRepo(id);
    if (!existingQuiz) 
    {
        throw Error("Quiz not found!");
    }

    return await quizRepo.getQuizByIdRepo(id)
}


const deleteQuizService =async(id)=>{
    const existingQuiz =await quizRepo.getQuizByIdRepo(id);
    if (!existingQuiz) 
    {
        throw Error("Quiz not found!");
    }

    return await quizRepo.deleteQuizRepo(id)
}

const getNewQuizsService = async () => {
    return await quizRepo.getNewQuizRepo();
}

module.exports = {
    findQuizService,
    countQuizService,
    getAllQuizService,
    createQuizService,
    updateQuizService,
    getQuizByIdService,
    deleteQuizService,
    getNewQuizsService
}