const fs = require('fs').promises;
const path = require('path');

const filesDir = path.join(__dirname, '../files');

// Ensure files directory exists
const ensureDirectoryExists = async () => {
  try {
    await fs.access(filesDir);
  } catch {
    await fs.mkdir(filesDir, { recursive: true });
  }
};

// Create a new file
const createFile = async (filename, content) => {
  await ensureDirectoryExists();
  
  const filePath = path.join(filesDir, `${filename}.txt`);
  
  try {
    await fs.access(filePath);
    throw new Error('File already exists');
  } catch {
    // File doesn't exist, create it
    await fs.writeFile(filePath, content);
    return {
      success: true,
      message: `File "${filename}" created successfully`,
      filename: `${filename}.txt`
    };
  }
};

// Get all files
const getAllFiles = async () => {
  await ensureDirectoryExists();
  
  const files = await fs.readdir(filesDir);
  return files.filter(file => file.endsWith('.txt'));
};

// Read file content
const readFile = async (filename) => {
  await ensureDirectoryExists();
  
  const filePath = path.join(filesDir, `${filename}.txt`);
  
  try {
    await fs.access(filePath);
    const content = await fs.readFile(filePath, 'utf8');
    return content;
  } catch {
    throw new Error('File not found');
  }
};

// Update file content
const updateFile = async (filename, content) => {
  await ensureDirectoryExists();
  
  const filePath = path.join(filesDir, `${filename}.txt`);
  
  try {
    await fs.access(filePath);
    await fs.writeFile(filePath, content);
    return {
      success: true,
      message: `File "${filename}" updated successfully`
    };
  } catch {
    throw new Error('File not found');
  }
};

// Delete a file
const deleteFile = async (filename) => {
  await ensureDirectoryExists();
  
  const filePath = path.join(filesDir, `${filename}.txt`);
  
  try {
    await fs.access(filePath);
    await fs.unlink(filePath);
    return {
      success: true,
      message: `File "${filename}" deleted successfully`
    };
  } catch {
    throw new Error('File not found');
  }
};

module.exports = {
  createFile,
  getAllFiles,
  readFile,
  updateFile,
  deleteFile
};