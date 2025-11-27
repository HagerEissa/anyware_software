const announcementModel = require('../models/announcement.model');



const findAnnouncementRepo = async (queryFilter, sortBy, sortOrder, page, pageSize) => {
    return await announcementModel.find(queryFilter)
        .sort({ [sortBy]: +sortOrder })
        .skip((page - 1) * pageSize)
        .limit(pageSize);
}

const countAnnouncementRepo = async (filter) => {
  return await announcementModel.countDocuments(filter);
};


const getAllAnnouncementRepo = async() => {
  return await announcementModel.find();
}


const getAnnouncementByIdRepo = async(announcementId) => {
  return await announcementModel.findById(announcementId);
}

const createAnnouncementRepo = async(newAnnouncement) => {
  return await announcementModel.create(newAnnouncement)
};

const updateAnnouncementRepo = async(id, updatedData) => {
    const announcement = await announcementModel.findByIdAndUpdate(id,updatedData,{ new: true })
    if (!announcement) {
        throw new Error('announcement not found')
    }   
  
    return announcement;
}

const deleteAnnouncementRepo = async(id) => {
    const announcement = await announcementModel.findByIdAndDelete(id)
    if (!announcement) {
        throw new Error('announcement not found')
    }   
  
    return announcement;

}

const getNewAnnouncementsRepo = async () => {
    return await announcementModel.find().sort({ createdAt: -1 }).limit(5);
}

module.exports = {
  findAnnouncementRepo,
  countAnnouncementRepo,
  getAllAnnouncementRepo,
  getAnnouncementByIdRepo,
  createAnnouncementRepo,
  updateAnnouncementRepo,
  deleteAnnouncementRepo,
  getNewAnnouncementsRepo
}