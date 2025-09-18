/**
 * Test script for OCR functionality
 */
const fs = require('fs');
const path = require('path');
const inputService = require('./src/services/inputService');

// Create a test image with text
async function createTestImage() {
  // Check if uploads directory exists, if not create it
  const uploadsDir = path.join(__dirname, 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  // Create a mock file object similar to what multer would provide
  const mockFile = {
    filename: 'test-image.png',
    originalname: 'test-image.png',
    path: path.join(__dirname, 'uploads', 'test-image.png'),
    mimetype: 'image/png'
  };

  console.log('Test file object created:', mockFile);
  return mockFile;
}

// Test the OCR functionality
async function testOCR() {
  try {
    console.log('Starting OCR test...');
    
    // Create test image
    const testFile = await createTestImage();
    
    // Check if the file exists (for this test, we'll use any existing image in uploads folder)
    if (!fs.existsSync(testFile.path)) {
      console.log('Test image does not exist. Please place a test image at:', testFile.path);
      return;
    }
    
    console.log('Processing file with OCR...');
    const result = await inputService.processFileInput(testFile);
    
    console.log('OCR Result:');
    console.log('-----------------------------------');
    console.log('File Type:', result.type);
    console.log('Extracted Text:', result.extractedText);
    console.log('-----------------------------------');
    
    return result;
  } catch (error) {
    console.error('Error during OCR test:', error);
  }
}

// Run the test
testOCR().then(() => {
  console.log('OCR test completed');
});