import { OpenAI } from 'openai';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();

// Uses the GEMINI_API_KEY environment variable if apiKey not specified
const genai = new GoogleGenAI({});
const openai = new OpenAI();

// Or pass the API key directly
// const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

async function run () {
    const response = await genai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: 'Hello, how are you?',
  });

  console.log(response.text);
}

run ();