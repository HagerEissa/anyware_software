const express = require('express');
const router = express.Router();
const announcementController = require('../controllers/announcement.controller');



router.get('/list',announcementController.findAnnouncement)
router.get('/latest',announcementController.getNewAnnouncement);
router.get('/:id',announcementController.getAnnouncementById)
router.get("/", announcementController.getAllAnnouncement);
router.post('/',announcementController.createAnnouncement)
router.put('/:id',announcementController.updateAnnouncement)
router.delete('/:id',announcementController.deleteAnnouncement)


module.exports = router;