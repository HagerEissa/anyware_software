const announcementsRepo = require('../repositories/announcement.repo')


const findAnnouncementService = async(queryFilter, sortBy, sortOrder, page, pageSize) => {
  return await announcementsRepo.findAnnouncementRepo(queryFilter, sortBy, sortOrder, page, pageSize);
};


const countAnnouncementService = async (filter = {}) => {
  return await announcementsRepo.countAnnouncementRepo(filter);
};

const getAllAnnouncementService=async()=>{
    return await announcementsRepo.getAllAnnouncementRepo()
}

const createAnnouncementService=async(newData)=>{
    return await announcementsRepo.createAnnouncementRepo(newData)
}

const updateAnnouncementService=async(id,update)=>{
    const existingAnnouncement =await announcementsRepo.getAnnouncementByIdRepo(id);
    if (!existingAnnouncement) 
    {
        throw Error("Announcement not found!");
    }

    return await announcementsRepo.updateAnnouncementRepo(id,update)
}

const getAnnouncementByIdService=async(id)=>{
    const existingAnnouncement =await announcementsRepo.getAnnouncementByIdRepo(id);
    if (!existingAnnouncement) 
    {
        throw Error("Announcement not found!");
    }

    return await announcementsRepo.getAnnouncementByIdRepo(id)
}


const deleteAnnouncementService =async(id)=>{
    const existingAnnouncement =await announcementsRepo.getAnnouncementByIdRepo(id);
    if (!existingAnnouncement) 
    {
        throw Error("Announcement not found!");
    }

    return await announcementsRepo.deleteAnnouncementRepo(id)
}

const getNewAnnouncementsService = async () => {
    return await announcementsRepo.getNewAnnouncementsRepo();
}

module.exports = {
    findAnnouncementService,
    countAnnouncementService,
    getAllAnnouncementService,
    createAnnouncementService,
    updateAnnouncementService,
    getAnnouncementByIdService,
    deleteAnnouncementService,
    getNewAnnouncementsService
}