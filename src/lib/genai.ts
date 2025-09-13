import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

if (!GOOGLE_API_KEY) {
  throw new Error('Please define the GOOGLE_API_KEY environment variable inside .env.local');
}

// Initialize Google GenAI
const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);

export class GenAIClient {
  private model: GenerativeModel;

  constructor() {
    // Use gemini-1.5-flash model (stable and available)
    this.model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  }

  /**
   * Generate a quick summary for news cards
   */
  async generateQuickSummary(articleContent: string, title: string): Promise<string> {
    try {
      const prompt = `Generate a brief, engaging summary (2-3 sentences) for this news article. Focus on the key points and make it accessible to AI enthusiasts and learners.

Title: ${title}
Content: ${articleContent}

Summary:`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating quick summary:', error);
      throw new Error('Failed to generate article summary');
    }
  }

  /**
   * Generate a detailed summary for article pages
   */
  async generateDetailedSummary(articleContent: string, title: string): Promise<string> {
    try {
      const prompt = `Generate a detailed, two-paragraph summary of this news article. Write in simple language that's accessible to AI enthusiasts and learners. Focus on the technical aspects and implications.

Title: ${title}
Content: ${articleContent}

Detailed Summary:`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating detailed summary:', error);
      throw new Error('Failed to generate detailed summary');
    }
  }

  /**
   * Generate "Why it Matters" section
   */
  async generateWhyItMatters(articleContent: string, title: string): Promise<string> {
    try {
      const prompt = `Generate a "Why it Matters" section for this news article. Write a single paragraph that explains the significance and implications in a way that resonates with AI enthusiasts and learners. Focus on the broader impact and future implications.

Title: ${title}
Content: ${articleContent}

Why it Matters:`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating why it matters:', error);
      throw new Error('Failed to generate why it matters section');
    }
  }

  /**
   * Generate chatbot response for article-specific questions
   */
  async generateChatbotResponse(question: string, articleContent: string, title: string): Promise<string> {
    try {
      const prompt = `You are an AI assistant helping users understand this news article. Answer the user's question based on the article content. Be helpful, accurate, and engaging.

Article Title: ${title}
Article Content: ${articleContent}

User Question: ${question}

Answer:`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating chatbot response:', error);
      throw new Error('Failed to generate chatbot response');
    }
  }

  /**
   * Test the connection to Google GenAI
   */
  async testConnection(): Promise<boolean> {
    try {
      const result = await this.model.generateContent('Hello, this is a test message.');
      const response = await result.response;
      return response.text().length > 0;
    } catch (error) {
      console.error('Google GenAI connection test failed:', error);
      return false;
    }
  }
}

// Export a singleton instance
export const genAIClient = new GenAIClient();
