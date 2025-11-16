const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mock = require("./mockData");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(bodyParser.json());


app.get("/api/sessions", (req, res) => {
  const sessions = mock.getSessions();
  res.json({ ok: true, sessions });
});

app.get("/api/new-chat", (req, res) => {
  const id = mock.createSession("New Chat");
  res.json({ ok: true, sessionId: id });
});


app.get("/api/session/:id", (req, res) => {
  const conv = mock.getConversation(req.params.id);
  if (!conv) return res.status(404).json({ ok: false, error: "Session not found" });
  res.json({ ok: true, conversation: conv });
});

app.post("/api/chat/:id", (req, res) => {
  const id = req.params.id;
  const { question } = req.body;

  if (!question) return res.status(400).json({ ok: false, error: "question required" });

  mock.getConversation(id)?.push({ from: "user", text: question, time: Date.now() });

  let assistantText = "Sorry, I do not have an answer for that.";
  let structured = null;

  if (/price|items|under/i.test(question)) {
    assistantText = "Here are some matching items.";
    structured = {
      headers: ["Item", "Price", "Stock"],
      rows: [
        ["USB-C Cable", "$6.99", "In stock"],
        ["Earbuds", "$24.99", "Limited"],
        ["Power Bank", "$29.99", "In stock"],
      ],
    };
  } else if (/weather/i.test(question)) {
    assistantText = "Weather forecast for your selected city.";
    structured = {
      headers: ["Date", "High", "Low", "Condition"],
      rows: [
        ["2025-11-15", "30°C", "22°C", "Sunny"],
        ["2025-11-16", "28°C", "21°C", "Partly Cloudy"],
      ],
    };
  } else {
    assistantText = `Mock answer to: "${question}"`;
    structured = { headers: ["Key", "Value"], rows: [["Example", "Mock response"]] };
  }

  const assistantMsg = { from: "assistant", text: assistantText, structured, time: Date.now() };
  mock.addAssistantMessage(id, assistantMsg);

  res.json({ ok: true, response: assistantMsg });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
