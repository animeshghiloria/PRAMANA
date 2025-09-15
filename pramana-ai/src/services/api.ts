/**
 * API Service
 * Handles communication with the backend API
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

/**
 * Verify text content
 * @param text - Text content to verify
 * @returns Verification results
 */
export async function verifyText(text: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/verification/text`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error verifying text:', error);
    throw error;
  }
}

/**
 * Verify file content
 * @param file - File to verify (image or PDF)
 * @returns Verification results
 */
export async function verifyFile(file: File) {
  try {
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
 * Verify content from URL
 * @param url - URL to verify
 * @returns Verification results
 */
export async function verifyUrl(url: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/verification/url`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url }),
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error verifying URL:', error);
    throw error;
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