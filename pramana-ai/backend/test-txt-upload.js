const fs = require('fs');
const path = require('path');
const inputService = require('./src/services/inputService');

async function testTextFileProcessing() {
  try {
    console.log('Testing text file processing...');
    
    // Path to test text file
    const filePath = path.join(__dirname, 'uploads', 'test.txt');
    
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      console.error('Test file not found:', filePath);
      return;
    }
    
    // Create file object similar to what multer would provide
    const file = {
      path: filePath,
      mimetype: 'text/plain',
      originalname: 'test.txt'
    };
    
    // Process the file using inputService
    console.log('Processing text file...');
    const result = await inputService.processFileInput(file);
    
    console.log('Text file processing result:');
    console.log(result);
    
    console.log('Test completed successfully!');
  } catch (error) {
    console.error('Error during test:', error);
  }
}

// Run the test
testTextFileProcessing();