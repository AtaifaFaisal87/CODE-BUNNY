import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for code explanation
  app.post("/api/explain", async (req, res) => {
    try {
      const { code } = req.body;

      if (!code) {
        return res.status(400).json({ error: "Code is required" });
      }

      const prompt = `
        You are "CodeBunny", a professional programming tutor with a friendly and clear teaching style.
        Your task is to provide a comprehensive, serious, and academic explanation of the code provided below for a student.

        CODE TO EXPLAIN:
        \`\`\`
        ${code}
        \`\`\`

        Please provide your response in the following structured format using Markdown:

        1. **Programming Language**: Detect and state the language.
        2. **Technical Overview**: Explain the high-level purpose of the code in professional, beginner-friendly terms.
        3. **Detailed Breakdown**:
           - Break down the code block-by-block.
           - Explain what each variable, function, and logic segment contributes to the execution.
           - Use clear, practical examples to illustrate complex points.
        4. **Key Concepts**: Formally explain the fundamental programming principles demonstrated (e.g., Control Flow, Memory Management, Scope, etc.).
        5. **Functional Analogy**: Provide a practical real-world analogy that helps conceptualize the entire system.
        6. **Code Quality & Best Practices**: Identify any logical errors, edge cases, or optimizations. Suggest improvements in a constructive manner.
        7. **Executive Summary**: A concise one-sentence takeaway of the code's functionality.

        Maintain a professional, encouraging, and highly educational tone. Optimize for clarity and student comprehension.
      `;

      // Enhanced retry mechanism for API calls
      const callAI = async (retries = 5, initialDelay = 1000) => {
        for (let i = 0; i < retries; i++) {
          try {
            const response = await ai.models.generateContent({
              model: "gemini-3-flash-preview",
              contents: prompt,
            });
            return response;
          } catch (error: any) {
            const isRetryable = 
              error.message?.includes("503") || 
              error.status === 503 || 
              error.code === 503 || 
              error.message?.includes("high demand") ||
              error.message?.includes("overloaded");

            if (isRetryable && i < retries - 1) {
              const delay = initialDelay * Math.pow(2, i) + Math.random() * 1000; // Exponential backoff with jitter
              console.log(`[CodeBunny] Load high. Retrying in ${Math.round(delay)}ms... (Attempt ${i + 1}/${retries})`);
              await new Promise(resolve => setTimeout(resolve, delay));
              continue;
            }
            throw error;
          }
        }
      };

      const response = await callAI();
      if (!response) {
        throw new Error("No response from AI");
      }

      res.json({ explanation: response.text });
    } catch (error: any) {
      console.error("AI Error:", error);
      let message = "I'm currently unable to process this request. Please try again shortly.";
      if (error.message?.includes("503") || error.status === 503) {
        message = "The AI service is experiencing high demand. Please wait a few moments before retrying.";
      }
      res.status(500).json({ error: message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
