require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const clipRoutes = require('./routes/clips');

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN, 
  credentials: true }));

app.use('/api/auth', authRoutes);
app.use('/api/clips', clipRoutes);

const PORT = process.env.PORT || 4000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connect error', err);
   
  });






































