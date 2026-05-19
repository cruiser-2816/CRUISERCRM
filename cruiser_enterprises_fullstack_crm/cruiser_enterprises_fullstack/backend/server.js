
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

mongoose.connect('mongodb://127.0.0.1:27017/cruisercrm')
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.log(err));

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

const ClientSchema = new mongoose.Schema({
  clientName: String,
  company: String,
  email: String,
  phone: String,
  requirement: String,
  status: String,
  file: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Client = mongoose.model('Client', ClientSchema);

app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    const newClient = new Client({
      clientName: req.body.clientName,
      company: req.body.company,
      email: req.body.email,
      phone: req.body.phone,
      requirement: req.body.requirement,
      status: req.body.status,
      file: req.file ? req.file.filename : '',
    });

    await newClient.save();

    res.json({
      success: true,
      message: 'Client Data Uploaded Successfully',
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Upload Failed',
    });
  }
});

app.get('/api/clients', async (req, res) => {
  const clients = await Client.find();
  res.json(clients);
});

app.listen(5000, () => {
  console.log('Server Running on Port 5000');
});
