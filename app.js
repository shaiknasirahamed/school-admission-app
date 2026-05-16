const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

const dataFile = 'students.json';

if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, '[]');
}

app.get('/', (req, res) => {
    res.render('index');
});

app.post('/submit', (req, res) => {
    const students = JSON.parse(fs.readFileSync(dataFile));

    const newStudent = {
        id: Date.now(),
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        course: req.body.course,
        date: new Date().toLocaleString()
    };

    students.push(newStudent);

    fs.writeFileSync(dataFile, JSON.stringify(students, null, 2));

    res.redirect('/students');
});

app.get('/students', (req, res) => {
    const students = JSON.parse(fs.readFileSync(dataFile));
    res.render('students', { students });
});

app.listen(PORT, () => {
    console.log(`Application running on port ${PORT}`);
});

