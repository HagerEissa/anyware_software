const announcementsService = require('../services/announcement.service')


const findAnnouncement = async(req,res)=>{
    try {
        let { searchTerm,sortBy="createdAt", sortOrder, page, pageSize,semester } = req.query;

        sortOrder = sortOrder === 'asc' ? 1 : -1;
        page = Number(page) || 1;
        pageSize = Number(pageSize) || 10;

        let queryFilter = {};

        if (searchTerm && searchTerm !== 'null') {
            queryFilter.$or = [// The regex pattern ensures it finds partial matches
                { title: { $regex: ".*" + searchTerm + ".*", $options: 'i' } },
                { body: { $regex: ".*" + searchTerm + ".*", $options: 'i' } },
                { semester: { $regex: ".*" + searchTerm + ".*", $options: 'i' } },
                { author: { $regex: ".*" + searchTerm + ".*", $options: 'i' } }
            ];
        }
        if (semester && semester !== 'null') {
            queryFilter.semester = semester;
        }

        const announcements = await announcementsService.findAnnouncementService(queryFilter,sortBy, sortOrder, page, pageSize);
        const total = await announcementsService.countAnnouncementService(queryFilter);
        
        res.status(200).json({
            total,
            page,
            pageSize,
            totalPages: Math.ceil(total / pageSize),
            data: announcements
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
    }




const getAllAnnouncement=async (req, res) => {
    try {
        const Announcements = await announcementsService.getAllAnnouncementService();
        res.status(200).json(Announcements);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const createAnnouncement=async(req,res)=>{
    try{
        const announcement = await announcementsService.createAnnouncementService(req.body); 
        return res.status(201).json(announcement);
    }catch(err){
        res.status(500).json({ error: err.message });
    }
}


const updateAnnouncement=async(req,res)=>{
    try{
        const announcement = await announcementsService.updateAnnouncementService(req.params.id,req.body);
        if(!announcement){
            return res.status(404).json({ message: 'announcement not found' });
        }
        
        res.status(200).json(announcement);
    }catch(error){
        res.status(500).json({ error: error.message });
    }
}

const getAnnouncementById=async(req,res)=>{
    try {
        const { id } = req.params;
        const announcement = await announcementsService.getAnnouncementByIdService(id);
        if (!announcement) {
            return res.status(404).json({ message: 'announcement not found' });
        }
        res.status(200).json(announcement);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


const deleteAnnouncement =async(req,res)=>{
    try{
        const {id} = req.params;
        const announcement = await announcementsService.deleteAnnouncementService(id);
        if(!announcement){
            return res.status(404).json({ message: 'announcement not found' });
        }
        res.status(200).json({ message: 'announcement deleted successfully',announcement });
    }catch(error){
        res.status(500).json({ error: error.message });
    }
}

const getNewAnnouncement = async (req, res) => {
    try{
        const announcements = await announcementsService.getNewAnnouncementsService();
        res.status(200).json(announcements);
    }catch(error){
        res.status(500).json({ error: error.message });
    }
}

module.exports = {
    findAnnouncement,
    getAllAnnouncement,
    createAnnouncement,
    updateAnnouncement,
    getAnnouncementById,
    deleteAnnouncement,
    getNewAnnouncement
}