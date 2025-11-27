const express = require("express");
const cors = require("cors");
const announcementRoutes = require('./routes/announcement.routes');
const quizRoutes = require('./routes/quiz.routes');
const app = express();


app.use(cors());
app.use(express.json());


app.use('/api/announcement',announcementRoutes );
app.use('/api/quiz',quizRoutes );



app.use((req,res)=>{
    res.status(404).json({ message: "Route not found" });
});

module.exports = app;
