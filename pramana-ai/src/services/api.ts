/**
 * API Service
 * Handles communication with the backend API
 */

import { analyzeImage, analyzeText } from './openrouter';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081/api';

/**
 * Verify text content
 * @param text - Text content to verify
 * @returns Verification results
 */
export async function verifyText(text: string) {
  try {
    // Use direct Groq API for text verification instead of backend
    // This avoids the "Failed to fetch" error when backend is unreachable
    const analysis = await analyzeText(text);
    
    return {
      result: analysis,
      source: "groq",
      verified: true
    };
  } catch (error) {
    console.error('Error verifying text:', error);
    // Return a fallback response instead of throwing an error
    return {
      result: { content: "Unable to verify text due to connection issues. Please try again later." },
      source: "fallback",
      verified: false
    };
  }
}

/**
 * Verify file content
 * @param file - File to verify (image or PDF)
 * @returns Verification results
 */
export async function verifyFile(file: File) {
  try {
    // For image files, use Gemini model through OpenRouter
    if (file.type.startsWith('image/')) {
      // Convert file to data URL for processing
      const fileUrl = await fileToDataUrl(file);
      const analysis = await analyzeImage(fileUrl, "Verify the authenticity of this image and describe any signs of manipulation or AI generation");
      
      return {
        result: analysis,
        source: "gemini",
        verified: true
      };
    }
    
    // For text files, handle directly
    if (file.type === 'text/plain') {
      const text = await file.text();
      return await verifyText(text);
    }
    
    // For other file types, use existing backend API
    const formData = new FormData();
    formData.append('user_file', file);

    const response = await fetch(`${API_BASE_URL}/verification/file`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error verifying file:', error);
    throw error;
  }
}

/**
 * Convert File object to data URL
 * @param file - File to convert
 * @returns Promise resolving to data URL
 */
async function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Verify content from URL
 * @param url - URL to verify
 * @returns Verification results
 */
export async function verifyUrl(url: string) {
  try {
    // Use direct Groq API for URL verification instead of backend
    // This avoids the "Failed to fetch" error when backend is unreachable
    const analysis = await analyzeText(`Analyze and verify this URL: ${url}`);
    
    return {
      result: analysis,
      source: "groq",
      verified: true,
      url: url
    };
  } catch (error) {
    console.error('Error verifying URL:', error);
    // Return a fallback response instead of throwing an error
    return {
      result: { content: "Unable to verify URL due to connection issues. Please try again later." },
      source: "fallback",
      verified: false,
      url: url
    };
  }
}

/**
 * Check API health
 * @returns Health status
 */
export async function checkApiHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    return await response.json();
  } catch (error) {
    console.error('API health check failed:', error);
    return { status: 'error', message: 'API is unreachable' };
  }
}