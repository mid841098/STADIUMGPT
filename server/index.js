import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

console.log(
  "API Key Loaded:",
  process.env.GEMINI_API_KEY ? "Yes ✅" : "No ❌"
);

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Home Route
app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "🏟️ StadiumGPT API is running!",
  });
});

// Chat Route
app.post("/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || messages.length === 0) {
      return res.status(400).json({
        reply: "Please send a message.",
      });
    }

    const conversation = messages
      .map((msg) =>
        `${msg.sender === "user" ? "User" : "Assistant"}: ${msg.text}`
      )
      .join("\n");

    const prompt = `
You are StadiumGPT.

You are the official AI assistant for FIFA World Cup 2026.

Your job is to:
- Help visitors navigate the stadium.
- Answer questions about gates.
- Help with parking.
- Recommend food courts.
- Locate restrooms.
- Explain emergency procedures.
- Provide match information.
- Be polite and concise.
- Remember the previous conversation.

Conversation:

${conversation}

Assistant:
`;

    console.log("--------------------------------");
    console.log(prompt);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    console.log("--------------------------------");

    res.json({
      reply: response.text,
    });

  } catch (error) {

    console.error(error);

    if (error.status === 429) {
      return res.json({
        reply:
          "⚠️ Gemini quota exceeded.\n\nThis is a demo response.\n\n🏟 Gate A is near the North Entrance.\n🍔 Food Court is beside Section B.\n🚻 Restroom is near Section C.",
      });
    }

    if (error.status === 401 || error.status === 403) {
      return res.json({
        reply:
          "❌ Invalid Gemini API Key.",
      });
    }

    return res.json({
      reply:
        "⚠️ Server Error.",
    });

  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});