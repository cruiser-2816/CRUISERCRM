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

const FileSchema = new mongoose.Schema({
  filename: String,
  filepath: String,
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

const File = mongoose.model('File', FileSchema);

app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    const newFile = new File({
      filename: req.file.filename,
      filepath: req.file.path,
    });

    await newFile.save();

    res.json({
      success: true,
      message: 'File Uploaded Successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Upload Failed',
    });
  }
});

app.listen(5000, () => {
  console.log('Server Running on Port 5000');
});
