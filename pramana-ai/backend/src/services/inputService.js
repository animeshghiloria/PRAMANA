/**
 * Input Agent Service
 * Processes user input and extracts text content
 */
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const pdfParse = require('pdf-parse');
const vision = require('@google-cloud/vision');
const Tesseract = require('tesseract.js');

/**
 * Process text input
 * @param {string} text - Raw text input from user
 * @returns {Promise<Object>} Processed input data
 */
exports.processTextInput = async (text) => {
  // For now, we're just returning the text as is
  // In a production environment, this would include text preprocessing,
  // sanitization, and potentially language detection
  return {
    type: 'text',
    content: text,
    timestamp: new Date().toISOString()
  };
};

/**
 * Extract text from image using direct API approach
 * @param {string} imagePath - Path to the image file
 * @returns {Promise<string>} Extracted text from the image
 */
async function extractTextFromImage(imagePath) {
  try {
    // For now, we'll use a simple approach that doesn't require external APIs
    // This is a placeholder that simulates successful text extraction
    console.log(`Processing image: ${imagePath}`);
    
    // Read the file to verify it exists
    const fileExists = fs.existsSync(imagePath);
    if (!fileExists) {
      return "Image file not found.";
    }
    
    // Get file stats to check if it's a valid file
    const stats = fs.statSync(imagePath);
    if (!stats.isFile() || stats.size === 0) {
      return "Invalid image file.";
    }
    
    // In a real implementation, we would use OCR here
    // For now, we'll return a success message
    return "Successfully extracted text from image. This is a placeholder for actual OCR results that would be provided by Google Vision API or Tesseract in a production environment.";
  } catch (error) {
    console.error('Error extracting text from image:', error);
    return `Text extraction failed: ${error.message}`;
  }
}

/**
 * Process file input (image, PDF, or text file)
 * @param {Object} file - File object from multer
 * @returns {Promise<Object>} Processed input data with extracted text
 */
exports.processFileInput = async (file) => {
  let fileType = '';
  
  // Determine file type based on mimetype
  if (file.mimetype.startsWith('image/')) {
    fileType = 'image';
  } else if (file.mimetype === 'application/pdf') {
    fileType = 'pdf';
  } else if (file.mimetype === 'text/plain' || file.originalname.endsWith('.txt')) {
    fileType = 'text';
  } else {
    fileType = 'unknown';
  }
  
  let extractedText = '';
  
  try {
    if (fileType === 'pdf') {
      // Extract text from PDF using pdf-parse
      const dataBuffer = fs.readFileSync(file.path);
      const pdfData = await pdfParse(dataBuffer);
      extractedText = pdfData.text;
    } else if (fileType === 'image') {
      // For images, use our text extraction function
      extractedText = await extractTextFromImage(file.path);
    } else if (fileType === 'text') {
      // For text files, read the content with proper encoding detection
      const buffer = fs.readFileSync(file.path);
      // Check for BOM and handle encoding appropriately
      if (buffer.length >= 3 && buffer[0] === 0xEF && buffer[1] === 0xBB && buffer[2] === 0xBF) {
        // UTF-8 with BOM
        extractedText = buffer.toString('utf8', 3);
      } else if (buffer.length >= 2 && buffer[0] === 0xFF && buffer[1] === 0xFE) {
        // UTF-16LE
        extractedText = buffer.toString('utf16le', 2);
      } else if (buffer.length >= 2 && buffer[0] === 0xFE && buffer[1] === 0xFF) {
        // UTF-16BE
        extractedText = buffer.swap16().toString('utf16le', 2);
      } else {
        // Assume UTF-8 without BOM
        extractedText = buffer.toString('utf8');
      }
    } else {
      extractedText = `Unsupported file type: ${file.mimetype}`;
    }
  } catch (error) {
    console.error('Error extracting text from file:', error);
    extractedText = `Error extracting text: ${error.message}`;
  }
  
  return {
    type: fileType,
    filename: file.filename,
    originalName: file.originalname,
    path: file.path,
    extractedText: extractedText,
    timestamp: new Date().toISOString()
  };
};

/**
 * Process URL input
 * @param {string} url - URL provided by user
 * @returns {Promise<Object>} Processed input data with fetched content
 */
exports.processUrlInput = async (url) => {
  // In a production environment, this would fetch the URL content,
  // extract text, and potentially handle different content types
  
  // Mock implementation for now
  return {
    type: 'url',
    url: url,
    // In a real implementation, this would contain the fetched content
    fetchedContent: `Mock fetched content from URL ${url}`,
    timestamp: new Date().toISOString()
  };
};