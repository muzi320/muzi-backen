const express = require("express");
const cors = require("cors");
const fetch = (...args) => import("node-fetch").then(({ default: f }) => f(...args));

const app = express();
app.use(cors());
app.use(express.json());

// ⚠️ API Key directly embedded (as per request)
const OPENAI_KEY = ""; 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
const MODEL = "gpt-3.5-turbo";

app.post("/ask", async (req, res) => {
  try {
    const { prompt } = req.body;l

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: "system",
            content:
              "You are Muzi, a helpful bilingual assistant created by Muzaffer Naeem. "
              + "If user speaks Urdu, reply in Urdu. If user speaks English, reply in English. "
              + "Keep tone futuristic like Jarvis.",
          },
          { role: "user", content: prompt },
        ],
      }),
    });

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content || "Sorry, I could not reply.";
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(3000, () => console.log("🚀 Muzi backend running on http://localhost:3000"));
