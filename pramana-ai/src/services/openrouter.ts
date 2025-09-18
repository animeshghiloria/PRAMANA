/**
 * Groq API Service
 * Handles communication with Groq API for AI model access
 */

import { Groq } from 'groq-sdk';

// Initialize Groq client
const groq = new Groq({
  apiKey: process.env.NEXT_PUBLIC_GROQ_API_KEY || "",
  dangerouslyAllowBrowser: true,
});

/**
 * Process image with Google Gemini model
 * @param imageUrl - URL of the image to analyze
 * @param prompt - Text prompt to send with the image
 * @returns AI analysis results
 */
export async function analyzeImage(
  imageUrl: string, 
  prompt: string = "What is in this image?", 
  onChunk?: (chunk: string) => void
) {
  try {
    // Check if API key is configured
    const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY;
    if (!apiKey || apiKey === "") {
      throw new Error("Groq API key is not configured. Please add a valid API key to your .env.local file.");
    }
    
    const fullPrompt = `${prompt}\n\nImage: ${imageUrl}`;
    
    // If streaming is requested (onChunk callback provided)
    if (onChunk) {
      const chatCompletion = await groq.chat.completions.create({ 
        messages: [ 
          { 
            role: "user", 
            content: fullPrompt
          } 
        ], 
        model: "openai/gpt-oss-120b", 
        temperature: 1, 
        max_tokens: 8192, 
        top_p: 1, 
        stream: true, 
        reasoning_effort: "medium", 
        stop: null,
        tools: [ 
          { 
            type: "browser_search" 
          }, 
          { 
            type: "code_interpreter" 
          } 
        ]
      });

      let fullContent = '';
      for await (const chunk of chatCompletion) {
        const content = chunk.choices[0]?.delta?.content || '';
        fullContent += content;
        onChunk(content);
      }

      return {
        role: 'assistant',
        content: fullContent
      };
    } else {
      // Non-streaming response
      const chatCompletion = await groq.chat.completions.create({ 
        messages: [ 
          { 
            role: "user", 
            content: fullPrompt
          } 
        ], 
        model: "openai/gpt-oss-120b", 
        temperature: 1, 
        max_tokens: 8192, 
        top_p: 1, 
        stream: false, 
        reasoning_effort: "medium", 
        stop: null,
        tools: [ 
          { 
            type: "browser_search" 
          }, 
          { 
            type: "code_interpreter" 
          } 
        ]
      });

      return chatCompletion.choices[0].message;
    }
  } catch (error) {
    console.error('Error analyzing image with Groq:', error);
    // Provide more user-friendly error message
    if (error instanceof Error) {
      if (error.message.includes("API key")) {
        throw new Error("API key error: Please configure a valid Groq API key");
      } else if (error.message.includes("network")) {
        throw new Error("Network error: Please check your internet connection");
      }
    }
    throw error;
  }
}

/**
 * Process text with Groq model
 * @param text - Text to analyze
 * @param onChunk - Optional callback for streaming responses
 * @returns AI analysis results
 */
export async function analyzeText(text: string, onChunk?: (chunk: string) => void) {
  try {
    // If streaming is requested (onChunk callback provided)
    if (onChunk) {
      const chatCompletion = await groq.chat.completions.create({ 
        messages: [ 
          { 
            role: "user", 
            content: text
          } 
        ], 
        model: "openai/gpt-oss-120b", 
        temperature: 1, 
        max_tokens: 8192, 
        top_p: 1, 
        stream: true, 
        reasoning_effort: "medium", 
        stop: null,
        tools: [ 
          { 
            type: "browser_search" 
          }, 
          { 
            type: "code_interpreter" 
          } 
        ]
      });

      let fullContent = '';
      for await (const chunk of chatCompletion) {
        const content = chunk.choices[0]?.delta?.content || '';
        fullContent += content;
        onChunk(content);
      }

      return {
        role: 'assistant',
        content: fullContent
      };
    } else {
      // Non-streaming response
      const chatCompletion = await groq.chat.completions.create({ 
        messages: [ 
          { 
            role: "user", 
            content: text
          } 
        ], 
        model: "openai/gpt-oss-120b", 
        temperature: 1, 
        max_tokens: 8192, 
        top_p: 1, 
        stream: false, 
        reasoning_effort: "medium", 
        stop: null,
        tools: [ 
          { 
            type: "browser_search" 
          }, 
          { 
            type: "code_interpreter" 
          } 
        ]
      });

      return chatCompletion.choices[0].message;
    }
  } catch (error) {
    console.error('Error analyzing text with Groq:', error);
    throw error;
  }
}

/**
 * Check if Groq API is properly configured
 * @returns Configuration status
 */
export function checkOpenRouterConfig() {
  const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY;
  return {
    configured: !!apiKey,
    message: apiKey ? 'Groq API is configured' : 'Groq API key is missing'
  };
}