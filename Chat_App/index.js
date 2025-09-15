import { GoogleGenAI } from "@google/genai";
import PromptSync from "prompt-sync";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const context = [];

async function chatCompletion() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: context,
  });
  const assistantText =
    response.text ||
    (response.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ?? "");
  context.push({ role: "model", parts: [{ text: assistantText }] });
  console.log("Assistant:", assistantText);
}

async function run() {
  const input = PromptSync({ sigint: true });
  while (true) {
    const userInput = input("Enter your message: ");
    if (userInput.toLowerCase() === "exit") {
      console.log("Exiting chat...");
      break;
    }
    context.push({ role: "user", parts: [{ text: userInput }] });
    try {
      await chatCompletion();
    } catch (err) {
      console.error("API error:", err);
    }
  }
  console.log("Goodbye!");
}

run();
