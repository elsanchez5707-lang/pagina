const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => res.render('home'));
app.get('/razones', (req, res) => res.render('razones'));
app.get('/porque', (req, res) => res.render('porque'));
app.get('/destino', (req, res) => res.render('destino'));
app.get('/tu-yo', (req, res) => res.render('tu-yo'));
app.get('/historia', (req, res) => res.render('historia'));
app.get('/para-ti', (req, res) => res.render('para-ti'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
