const quizModel = require('../models/quiz.model');



const findQuizRepo = async (queryFilter, sortBy, sortOrder, page, pageSize) => {
    return await quizModel.find(queryFilter)
        .sort({ [sortBy]: +sortOrder })
        .skip((page - 1) * pageSize)
        .limit(pageSize);
}

const countQuizRepo = async (filter) => {
  return await quizModel.countDocuments(filter);
};


const getAllQuizRepo = async() => {
  return await quizModel.find();
}


const getQuizByIdRepo = async(id) => {
  return await quizModel.findById(id);
}

const createQuizRepo = async(data) => {
  return await quizModel.create(data)
};

const updateQuizRepo = async(id, updatedData) => {
    const quiz = await quizModel.findByIdAndUpdate(id,updatedData,{ new: true })
    if (!quiz) {
        throw new Error('quiz not found')
    }   
  
    return quiz;
}

const deleteQuizRepo = async(id) => {
    const quiz = await quizModel.findByIdAndDelete(id)
    if (!quiz) {
        throw new Error('quiz not found')
    }   
  
    return quiz;

}

const getNewQuizRepo = async () => {
    return await quizModel.find().sort({ createdAt: -1 }).limit(5);
}

module.exports = {
  findQuizRepo,
  countQuizRepo,
  getAllQuizRepo,
  getQuizByIdRepo,
  createQuizRepo,
  updateQuizRepo,
  deleteQuizRepo,
  getNewQuizRepo
}