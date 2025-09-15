const fs = require('fs');
const path = require('path');
const inputService = require('../services/inputService');
const detectorService = require('../services/detectorService');
const verificationService = require('../services/verificationService');
const educatorService = require('../services/educatorService');
const outputService = require('../services/outputService');

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

/**
 * Verify text content
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
exports.verifyText = async (req, res, next) => {
  try {
    const { text } = req.body;
    
    if (!text) {
      return res.status(400).json({ 
        status: 'error', 
        message: 'Text content is required' 
      });
    }

    // Process through the agent pipeline
    const processedInput = await inputService.processTextInput(text);
    const detectionResults = await detectorService.analyzeContent(processedInput);
    const verificationResults = await verificationService.verifyContent(detectionResults);
    const educationalContent = await educatorService.generateExplanation(verificationResults);
    const formattedResponse = outputService.formatResponse({
      detectionResults,
      verificationResults,
      educationalContent
    });

    return res.status(200).json(formattedResponse);
  } catch (error) {
    console.error('Error verifying text:', error);
    next(error);
  }
};

/**
 * Verify file content (image or PDF)
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
exports.verifyFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        status: 'error', 
        message: 'File is required' 
      });
    }

    // Process through the agent pipeline
    const processedInput = await inputService.processFileInput(req.file);
    const detectionResults = await detectorService.analyzeContent(processedInput);
    const verificationResults = await verificationService.verifyContent(detectionResults);
    const educationalContent = await educatorService.generateExplanation(verificationResults);
    const formattedResponse = outputService.formatResponse({
      detectionResults,
      verificationResults,
      educationalContent
    });

    return res.status(200).json(formattedResponse);
  } catch (error) {
    console.error('Error verifying file:', error);
    next(error);
  }
};

/**
 * Verify content from URL
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
exports.verifyUrl = async (req, res, next) => {
  try {
    const { url } = req.body;
    
    if (!url) {
      return res.status(400).json({ 
        status: 'error', 
        message: 'URL is required' 
      });
    }

    // Process through the agent pipeline
    const processedInput = await inputService.processUrlInput(url);
    const detectionResults = await detectorService.analyzeContent(processedInput);
    const verificationResults = await verificationService.verifyContent(detectionResults);
    const educationalContent = await educatorService.generateExplanation(verificationResults);
    const formattedResponse = outputService.formatResponse({
      detectionResults,
      verificationResults,
      educationalContent
    });

    return res.status(200).json(formattedResponse);
  } catch (error) {
    console.error('Error verifying URL:', error);
    next(error);
  }
};