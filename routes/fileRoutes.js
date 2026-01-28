const express = require('express');
const router = express.Router();
const {
  createFile,
  getAllFiles,
  readFile,
  updateFile,
  deleteFile
} = require('../utils/fileHandler');

// CREATE - Create a new file
router.post('/create', async (req, res) => {
  try {
    const { nameOfFile, desc } = req.body;
    
    if (!nameOfFile || !desc) {
      return res.status(400).json({ 
        success: false, 
        message: 'Both filename and description are required' 
      });
    }

    const result = await createFile(nameOfFile, desc);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// READ - Get all files or specific file content
router.get('/read', async (req, res) => {
  try {
    const { nameOfFile } = req.query;
    
    if (nameOfFile) {
      // Read specific file content
      const content = await readFile(nameOfFile);
      res.status(200).json({ 
        success: true, 
        filename: nameOfFile, 
        content 
      });
    } else {
      // List all files
      const files = await getAllFiles();
      res.status(200).json({ 
        success: true, 
        files 
      });
    }
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// UPDATE - Update file content
router.put('/update', async (req, res) => {
  try {
    const { nameOfFile, content } = req.body;
    
    if (!nameOfFile || !content) {
      return res.status(400).json({ 
        success: false, 
        message: 'Both filename and content are required' 
      });
    }

    const result = await updateFile(nameOfFile, content);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// DELETE - Delete a file
router.delete('/delete', async (req, res) => {
  try {
    const { nameOfFile } = req.body;
    
    if (!nameOfFile) {
      return res.status(400).json({ 
        success: false, 
        message: 'Filename is required' 
      });
    }

    const result = await deleteFile(nameOfFile);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

module.exports = router;