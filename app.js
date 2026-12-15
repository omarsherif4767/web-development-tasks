const express = require('express');
const mongoose = require('mongoose');
const coursesRouter = require('./routes/courses');

const app = express();

app.use(express.json());

// MongoDB Atlas url: replace YOUR_PASSWORD with the password of the Omar012 database user
// (note the /coursesDB before the ? -> that is the database name)
const uri = 'mongodb://Omar012:Course2026@ac-wiyn7w8-shard-00-00.lum1dxt.mongodb.net:27017,ac-wiyn7w8-shard-00-01.lum1dxt.mongodb.net:27017,ac-wiyn7w8-shard-00-02.lum1dxt.mongodb.net:27017/coursesDB?ssl=true&replicaSet=atlas-123zq8-shard-0&authSource=admin';
const databaseConnect = async () => {
    try {
        await mongoose.connect(uri);
        console.log(`Successful Connection to MongoDB`);
    } catch (error) {
        console.log(error);
    }
};
databaseConnect();

// Mount the router at /courses
app.use('/courses', coursesRouter);

app.use((req, res) => {
    res.status(404).send('Page not found');
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
