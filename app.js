const express = require('express');
const app = express();
const path = require('path');
const port = 3000;

// Set EJS as the templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.render('index', { title: 'Cradle of Youth' });
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
