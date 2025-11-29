import type { Page } from '../types';

// 🔧 Structured command returned by Gemini
interface GeminiCommand {
  action: 'navigate' | 'filter_data';
  payload: {
    page?: Page;
    dateRange?: [string, string];
  };
}

/**
 * 🧠 Parses a natural language query into a structured command.
 * This is a mock Gemini integration — replace with real API when ready.
 *
 * @param query User's voice or typed query
 * @returns Structured GeminiCommand or null
 */
export async function parseQueryWithGemini(query: string): Promise<GeminiCommand | null> {
  console.log(`Sending query to Gemini: "${query}"`);

  // 🧪 MOCK LOGIC — Replace with real API call
  // import { GoogleGenAI } from '@google/genai';
  // const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  // const response = await ai.models.generateContent({ ... });

  const lowerQuery = query.toLowerCase();

  if (lowerQuery.includes('inventory')) {
    return { action: 'navigate', payload: { page: 'inventory' } };
  }
  if (lowerQuery.includes('dashboard') || lowerQuery.includes('home')) {
    return { action: 'navigate', payload: { page: 'dashboard' } };
  }
  if (lowerQuery.includes('staff') || lowerQuery.includes('employees')) {
    return { action: 'navigate', payload: { page: 'staff' } };
  }
  if (lowerQuery.includes('deliveries')) {
    return { action: 'navigate', payload: { page: 'deliveries' } };
  }
  if (lowerQuery.includes('invoice')) {
    return { action: 'navigate', payload: { page: 'invoices' } };
  }
  if (lowerQuery.includes('salaries') || lowerQuery.includes('payroll')) {
    return { action: 'navigate', payload: { page: 'salaries' } };
  }
  if (lowerQuery.includes('conversion')) {
    return { action: 'navigate', payload: { page: 'conversions' } };
  }

  console.log('No specific command recognized by mock Gemini service.');
  return null;
}
