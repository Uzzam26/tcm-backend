const express = require('express');
const cors = require('cors');
const helmet = require('helmet'); 
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

app.use(cors({
    origin: process.env.FRONTEND_URL || 'https://cautious-tcm.pages.dev',
    credentials: true
}));

app.use('/api/auth', (req, res) => res.json({ message: 'Auth route active' }));
app.use('/api/store', (req, res) => res.json({ message: 'Store route active' }));
app.use('/api/users', (req, res) => res.json({ message: 'Users route active' }));
app.use('/api/clubs', (req, res) => res.json({ message: 'Clubs route active' }));

app.get('/', (req, res) => {
    res.send('TCM Backend API is running successfully.');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong on the server!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app; 